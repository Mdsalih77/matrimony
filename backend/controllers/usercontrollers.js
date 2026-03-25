import User from "../models/usermodel.js"

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    let profilePhotoPath = "";
    let astrologyFilePath = "";

    if (req.files?.profilePhoto) {
      const photo = req.files.profilePhoto;
      const uploadPath = `uploads/${Date.now()}_${photo.name}`;
      await photo.mv(uploadPath);
      profilePhotoPath = uploadPath;
    }

    if (req.files?.astrologyFile) {
      const astro = req.files.astrologyFile;
      const uploadPath = `uploads/${Date.now()}_${astro.name}`;
      await astro.mv(uploadPath);
      astrologyFilePath = uploadPath;
    }

    const parseJSON = (data) => {
      if (!data) return [];
      if (typeof data === "string") return JSON.parse(data);
      return data;
    };

    const brothers = parseJSON(req.body.brothers);
    const sisters = parseJSON(req.body.sisters);
    const children = parseJSON(req.body.children);

    const newUser = new User({
      ...req.body,
      brothers,
      sisters,
      children,
      profilePhoto: profilePhotoPath,
      astrologyFile: astrologyFilePath,
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);

  } catch (error) {
    console.error("Create User Error:", error);
    res.status(500).json({ message: error.message });
  }
};


export const updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};