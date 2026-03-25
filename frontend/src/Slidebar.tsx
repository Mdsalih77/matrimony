import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import Admin from "./Admin";

interface Slide {
  _id: string;
  image: string;
  heading: string;
  description: string;
  slidebarColor: string;
  headingColor: string;
  descriptionColor: string;
  status: "active" | "inactive";
}


const Slidebar = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [image, setImage] = useState<File | string | null>(null);
  const [heading, setHeading] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [slidebarColor, setSlidebarColor] = useState<string>("#ffffff");
  const [headingColor, setHeadingColor] = useState<string>("#000000");
  const [descriptionColor, setDescriptionColor] = useState<string>("#000000");
  const [editingSlide, setEditingSlide] = useState<Slide | null>(null);
  const [collapsed, setCollapsed] = useState(false);



  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await axios.get("http://localhost:5000/slidebars");
        setSlides(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSlides();
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setImage(e.target.files[0]);
  };
  const handleLinkChange = (e: ChangeEvent<HTMLInputElement>) => setImage(e.target.value);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return alert("Please select a PNG file or provide image link!");

    const formData = new FormData();
    if (image instanceof File) formData.append("image", image);
    else formData.append("image", image);

    formData.append("heading", heading);
    formData.append("description", description);
    formData.append("slidebarColor", slidebarColor);
    formData.append("headingColor", headingColor);
    formData.append("descriptionColor", descriptionColor);

    try {
      const res = await axios.post("http://localhost:5000/slidebars", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(res.data);
      setSlides([res.data, ...slides]);
      setImage(null);
      setHeading("");
      setDescription("");
      setSlidebarColor("#ffffff");
      setHeadingColor("#000000");
      setDescriptionColor("#000000");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:5000/slidebars/${id}`);
      setSlides(slides.filter(slide => slide._id !== id));
    } catch (err) {
      console.error(err);
    }
  };


  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;

    const formData = new FormData();
    if (image instanceof File) formData.append("image", image);
    formData.append("heading", heading);
    formData.append("description", description);
    formData.append("slidebarColor", slidebarColor);
    formData.append("headingColor", headingColor);
    formData.append("descriptionColor", descriptionColor);

    try {
      const res = await axios.put(`http://localhost:5000/slidebars/${editingSlide._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSlides(slides.map(s => (s._id === editingSlide._id ? res.data : s)));
      setEditingSlide(null);
      setImage(null);
      setHeading("");
      setDescription("");
      setSlidebarColor("#ffffff");
      setHeadingColor("#000000");
      setDescriptionColor("#000000");
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusToggle = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      const res = await axios.put(`http://localhost:5000/slidebars/${id}`, { status: newStatus });
      setSlides(slides.map((s) => (s._id === id ? res.data : s)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className={`main-containers ${collapsed ? "collapsed" : ""}`}>
        <Admin collapsed={collapsed} setCollapsed={setCollapsed} />

        <h1 className="fw-bold ps-3 mb-3" style={{ fontSize: "2rem", borderLeft: "4px solid #A268FF", color: "#A268FF" }}>Slidebar</h1>
        <form
          className="slidebar-form"
          onSubmit={editingSlide ? handleUpdate : handleSubmit}
        >
          <div>
            <input type="file" accept="image/png" onChange={handleFileChange} />
            <input type="text" placeholder="Or paste image link" onChange={handleLinkChange} />
          </div>
          <input type="text" placeholder="Heading" value={heading} onChange={(e) => setHeading(e.target.value)} />
          <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

          <div>
            <label>Slidebar Color:</label>
            <input type="color" value={slidebarColor} onChange={(e) => setSlidebarColor(e.target.value)} />
          </div>

          <div>
            <label>Heading Color:</label>
            <input type="color" value={headingColor} onChange={(e) => setHeadingColor(e.target.value)} />
          </div>

          <div>
            <label>Description Color:</label>
            <input type="color" value={descriptionColor} onChange={(e) => setDescriptionColor(e.target.value)} />
          </div>

          <button type="submit">
            {editingSlide ? "Update Slide" : "Create Slide"}
          </button>
        </form>

        <div>
          <h2 style={{ marginTop: "40px" }}>All Slides</h2>
          <div className="slides-container">
            {slides.map((slide) => (
              <div key={slide._id} className="slide-card" style={{ backgroundColor: slide.slidebarColor }}>
                <div style={{ display: "flex", justifyContent: "center", alignContent: "center" }}>
                  <div>                
                    <img src={slide.image.startsWith("http") ? slide.image : `http://localhost:5000/uploads/${slide.image}`} alt="Slide" />
                  </div>
                  <div>
                    <h2 style={{ color: slide.headingColor }}>{slide.heading}</h2>
                    <p style={{ color: slide.descriptionColor }}>{slide.description}</p>
                    </div>
                </div>
                <button onClick={() => { setEditingSlide(slide); setHeading(slide.heading); setDescription(slide.description); setSlidebarColor(slide.slidebarColor); setHeadingColor(slide.headingColor); setDescriptionColor(slide.descriptionColor); }} className="btn btn-warning">Edit</button>                <button onClick={() => handleDelete(slide._id)} className="btn btn-danger">Delete</button>
                <label className="switch " >
                  <input
                    type="checkbox"
                    checked={slide.status === "active"}
                    onChange={() => handleStatusToggle(slide._id, slide.status)}
                  />
                  <span className="slider"></span>
                </label>
                <span style={{ marginLeft: "10px" }}>
                  {slide.status === "active" ? "🟢 Active" : "⚪ Inactive"}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default Slidebar;
