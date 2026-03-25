import Slidebar from "../models/slidebar.js";
import path from "path";
import fs from "fs";

export const createSlide = async (req, res) => {
  try {
    const { heading, description, slidebarColor, headingColor, descriptionColor } = req.body;

    if (!req.files || !req.files.image) {
      return res.status(400).json({ message: "PNG image is required" });
    }

    const imageFile = req.files.image;

    if (path.extname(imageFile.name).toLowerCase() !== ".png") {
      return res.status(400).json({ message: "Only PNG files are allowed" });
    }

    const uploadPath = path.join(process.cwd(), "uploads", Date.now() + "_" + imageFile.name);
    await imageFile.mv(uploadPath);

    const slide = new Slidebar({
      image: path.basename(uploadPath), 
      heading,
      description,
      slidebarColor,
      headingColor,
      descriptionColor
    });

    await slide.save();
    res.status(201).json(slide);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSlides = async (req, res) => {
  try {
    const slides = await Slidebar.find().sort({ createdAt: -1 });
    res.status(200).json(slides);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSlideById = async (req, res) => {
  try {
    const slide = await Slidebar.findById(req.params.id);
    if (!slide) return res.status(404).json({ message: "Slide not found" });
    res.status(200).json(slide);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSlide = async (req, res) => {
  try {
    const { heading, description, slidebarColor, headingColor, descriptionColor, status } = req.body;

    const slide = await Slidebar.findById(req.params.id);
    if (!slide) return res.status(404).json({ message: "Slide not found" });

    // Handle image upload
    if (req.files && req.files.image) {
      const imageFile = req.files.image;
      if (path.extname(imageFile.name).toLowerCase() !== ".png") {
        return res.status(400).json({ message: "Only PNG files are allowed" });
      }

      const oldImagePath = path.join(process.cwd(), "uploads", slide.image);
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);

      const uploadPath = path.join(process.cwd(), "uploads", Date.now() + "_" + imageFile.name);
      await imageFile.mv(uploadPath);
      slide.image = path.basename(uploadPath);
    }

    // Update fields
    slide.heading = heading || slide.heading;
    slide.description = description || slide.description;
    slide.slidebarColor = slidebarColor || slide.slidebarColor;
    slide.headingColor = headingColor || slide.headingColor;
    slide.descriptionColor = descriptionColor || slide.descriptionColor;

    // Update status correctly
    if (status) slide.status = status;

    await slide.save();
    res.status(200).json(slide);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const deleteSlide = async (req, res) => {
  try {
    const slide = await Slidebar.findByIdAndDelete(req.params.id);
    if (!slide) return res.status(404).json({ message: "Slide not found" });

    const imagePath = path.join(process.cwd(), "uploads", slide.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.status(200).json({ message: "Slide deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
