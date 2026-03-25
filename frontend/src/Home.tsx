import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass,faCalendarDays, faToriiGate} from "@fortawesome/free-solid-svg-icons";


const API_USER = "http://localhost:5000/users";
const API_SLIDES = "http://localhost:5000/slidebars";

interface UserType {
  _id: string;
  profilePhoto: string;
  name: string;
  age?: string;
  religion?: string;
  education?: string;
  occupation?: string;
  approved: boolean;
  status: string;
  fathername?: string;
  mothername?: string;
  fatheroccupation?: string;
  motheroccupation?: string;
  address1?: string;
  address2?: string;
  community?: string;
  caste?: string;
  subcaste?: string;
  hasChildren?: string;
  children?: { name: string; age: number; gender: string }[];
}

interface Slide {
  _id: string;
  image: string;
  heading: string;
  description: string;
  slidebarColor: string;
  headingColor: string;
  descriptionColor: string;
  status: string;
}

const Home: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserType[]>([]);
  const [minAge, setMinAge] = useState<number | "">("");
  const [maxAge, setMaxAge] = useState<number | "">("");
  const [religionFilter, setReligionFilter] = useState<string>("");

  const [modalUser, setModalUser] = useState<UserType | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<UserType[]>([]);



  const openProfileModal = () => setShowProfileModal(true);
  const closeProfileModal = () => setShowProfileModal(false);


  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInuser");
    navigate("/logining");
  };

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await axios.get(API_SLIDES);
        setSlides(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSlides();
  }, []);

  useEffect(() => {
    const loggedInUserRaw = localStorage.getItem("loggedInuser");
    if (!loggedInUserRaw) {
      navigate("/logining", { replace: true });
      return;
    }

    let localUser: UserType;
    try {
      localUser = JSON.parse(loggedInUserRaw);
    } catch {
      localStorage.removeItem("loggedInuser");
      navigate("/logining", { replace: true });
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_USER}/${localUser._id}`);
        setUser(res.data);
        localStorage.setItem("loggedInuser", JSON.stringify(res.data));
      } catch {
        localStorage.removeItem("loggedInuser");
        navigate("/logining", { replace: true });
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(API_USER);
        const activeApprovedUsers = res.data.filter(
          (u: UserType) => u.approved === true && u.status === "active"
        );
        setUsers(activeApprovedUsers);
        setFilteredUsers(activeApprovedUsers); // Initialize filteredUsers
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);


  if (loading)
    return (
      <div style={{ height: "80vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "10px", }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading data, please wait...</p>
      </div>
    );

  if (!user) return null;

  if (!user.approved || user.status !== "active") {
    const message = !user.approved
      ? "Your account is waiting for admin approval."
      : "Your account is inactive. Please contact admin.";

    return (
      <div style={{ height: "80vh", display: "flex", justifyContent: "center", alignItems: "center", }} >
        <div className={`alert ${!user.approved ? "alert-warning" : "alert-danger"} text-center`} style={{ fontSize: "1.2rem", maxWidth: "400px" }}>
          {message}
        </div>
      </div>
    );
  }


  const activeSlides = slides.filter((slide) => slide.status === "active");

  const openModal = (u: UserType) => {
    setModalUser(u);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalUser(null);
  };

  return (
    <>
      <div
        className="container-fluid"
        style={{
          background: "#F5F5F5",
          minHeight: "100vh",
          color: "black",
          paddingBottom: "40px",
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className=' mt-3' style={{ width: "100%", height: "50px", backgroundColor: "#A268FF", borderRadius: "20px", paddingTop: "8px" }}>
            <div className='container'>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4>DELTA MATRINOMY</h4>
                </div>
                <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
                  <p style={{ cursor: "pointer" }} onClick={openProfileModal}>Profile</p>
                  <p style={{ cursor: "pointer" }} onClick={handleLogout}>Logout</p>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="p-3 ">
              <h6>Filter</h6>
              <hr />
              <div className="inputContainer">
<FontAwesomeIcon icon={faCalendarDays} className="inputIcon" />
                <input
                  type="number"
                  placeholder="Min Age"
                  className="inputField"
                  value={minAge}
                  onChange={(e) => setMinAge(e.target.value ? parseInt(e.target.value) : "")}
                />
              </div>
              <div className="inputContainer">
<FontAwesomeIcon icon={faCalendarDays} className="inputIcon" />                <input
                  type="number"
                  placeholder="Max Age"
                  className="inputField"
                  value={maxAge}
                  onChange={(e) => setMaxAge(e.target.value ? parseInt(e.target.value) : "")}
                />
              </div>
              <div className="inputContainer">
                <FontAwesomeIcon icon={faToriiGate} className="inputIcon" />
                <input
                  type="text"
                  placeholder="Enter religion"
                  className="inputField"
                  value={religionFilter}
                  onChange={(e) => setReligionFilter(e.target.value)}
                />
              </div>

              {/* Add Filter Button */}
              <div style={{ display: "flex", gap: "5px" }}>
                <button
                  id="button"
                  onClick={() => {
                    const filtered = users.filter((u) => {
                      const age = u.age ? parseInt(u.age) : null;

                      const matchesAge =
                        (!minAge || (age !== null && age >= minAge)) &&
                        (!maxAge || (age !== null && age <= maxAge));

                      const matchesReligion =
                        !religionFilter || (u.religion && u.religion.toLowerCase().includes(religionFilter.toLowerCase()));

                      return matchesAge && matchesReligion;
                    });

                    setFilteredUsers(filtered);
                  }}
                >
                 <FontAwesomeIcon icon={faMagnifyingGlass}  /> Apply Filter
                </button>


                <button
                  className="buttons"
                  onClick={() => {
                    setMinAge("");
                    setMaxAge("");
                    setReligionFilter("");
                    setFilteredUsers(users); // Reset filtered users to show all
                  }}
                >
                <FontAwesomeIcon icon={faMagnifyingGlass} />  Reset Filter
                </button>
              </div>

            </div>

          </div>
          <div className="col-md-9">
            {activeSlides.length > 0 && (
              <div id="carouselExampleFade" className="carousel slide carousel-fade mb-4" data-bs-ride="carousel" >
                <div className="carousel-inner">
                  {activeSlides.map((slide, index) => (
                    <div key={slide._id} className={`carousel-item ${index === 0 ? "active" : ""}`} style={{ backgroundColor: slide.slidebarColor, borderRadius: "15px", padding: "20px", minHeight: "350px", display: "flex", alignItems: "center", justifyContent: "center", }} >
                      <div className="row align-items-center">
                        <div className="col-md-6 text-center">
                          <img
                            src={slide.image.startsWith("http") ? slide.image : `http://localhost:5000/uploads/${slide.image}`} alt="Slide" style={{ width: "100%", maxHeight: "320px", objectFit: "cover", borderRadius: "12px", }} />
                        </div>

                        <div className="col-md-6 mt-3 mt-md-0">
                          <h2 style={{ color: slide.headingColor, fontWeight: "bold", fontSize: "2rem", marginBottom: "15px", }}>
                            {slide.heading}
                          </h2>
                          <p style={{ color: slide.descriptionColor, fontSize: "1.1rem", lineHeight: "1.6", textAlign: "justify", }} >
                            {slide.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>
            )}

            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <div key={u._id} className="col">
                    <div className="profileCard" style={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 6px 15px rgba(0,0,0,0.1)", transition: "all 0.4s ease", backgroundColor: "#fff", }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                        e.currentTarget.style.boxShadow = "0 18px 35px rgba(75,0,130,0.25)";
                        e.currentTarget.style.filter = "brightness(1.02)";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0) scale(1)";
                        e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
                        e.currentTarget.style.filter = "brightness(1)";
                      }}
                    >
                      <div
                        style={{ width: "120px", height: "120px", margin: "15px auto 10px", borderRadius: "50%", padding: "5px", background: "linear-gradient(135deg, #A268FF, #C772FF)", display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden", transition: "all 0.4s ease", }}
                      >
                        <img
                          src={
                            u.profilePhoto
                              ? `http://localhost:5000/${u.profilePhoto}`
                              : "https://srcwap.com/wp-content/uploads/2022/08/no-avatar.webp"
                          }
                          alt={u.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: "50%",
                            transition: "all 0.5s ease",
                            boxShadow: "0 4px 15px rgba(162,104,255,0.3)",
                            cursor: "pointer",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = "scale(1.15)";
                            e.currentTarget.style.boxShadow = "0 10px 30px rgba(162,104,255,0.6), 0 0 15px rgba(162,104,255,0.4) inset";
                            e.currentTarget.style.animation = "float 2s ease-in-out infinite";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.boxShadow = "0 4px 15px rgba(162,104,255,0.3)";
                            e.currentTarget.style.animation = "none";
                          }}
                          onClick={() => openModal(u)}
                        />
                      </div>

                      <div style={{ textAlign: "center", padding: "10px 15px" }}>
                        <h5 style={{ color: "#4B0082", fontWeight: 600, marginBottom: "5px" }}>{u.name}</h5>
                        <p style={{ fontSize: "0.9rem", color: "#7A7A7A", marginBottom: "5px" }}>
                          {u.age ? `${u.age} years` : "-"} | {u.religion || "-"}
                        </p>
                        <p style={{ fontSize: "0.85rem", color: "#505050", marginBottom: "3px" }}>
                          <strong>Education:</strong> {u.education || "-"}
                        </p>
                        <p style={{ fontSize: "0.85rem", color: "#505050", marginBottom: "10px" }}>
                          <strong>Occupation:</strong> {u.occupation || "-"}
                        </p>
                        <button
                          onClick={() => openModal(u)}
                          style={{
                            padding: "6px 20px",
                            borderRadius: "20px",
                            border: "none",
                            background: "linear-gradient(135deg, #A268FF, #C772FF)",
                            color: "#fff",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.background = "linear-gradient(135deg, #C772FF, #A268FF)";
                            e.currentTarget.style.transform = "translateY(-3px)";
                            e.currentTarget.style.boxShadow = "0 6px 14px rgba(162,104,255,0.35)";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.background = "linear-gradient(135deg, #A268FF, #C772FF)";
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          View More
                        </button>
                      </div>
                    </div>
                  </div>

                ))
              ) : (
                <p>No users found with selected filters.</p>
              )}
            </div>

          </div>
        </div>
      </div>

      <Modal show={showModal} onHide={closeModal} size="lg" centered>
        <Modal.Header closeButton style={{ backgroundColor: "#A268FF", border: "0px solid #A268FF" }} >
          <Modal.Title ><h3>User Detail</h3></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {modalUser && (
            <div className="row">
              <div className="col-md-4 text-center">
                <img
                  src={
                    modalUser.profilePhoto
                      ? `http://localhost:5000/${modalUser.profilePhoto}`
                      : "https://via.placeholder.com/300x300?text=No+Image"
                  }
                  alt={modalUser.name}
                  className="img-fluid rounded shadow-sm mb-3"
                  style={{ maxHeight: "280px", objectFit: "cover", borderRadius: "12px" }}
                />
                <h5 className="mt-2 fw-bold">{modalUser.name}</h5>
                <p className="text-muted">{modalUser.age ? `${modalUser.age} years` : "-"}</p>
              </div>

              <div className="col-md-8">
                <div className="row">
                  <h6
                    className="fw-bold ps-3 mb-3"
                    style={{
                      fontSize: "1rem",
                      borderLeft: "4px solid #A268FF",
                      color: "#A268FF"
                    }}
                  >
                    Personal Details
                  </h6>
                  <div className="col-6 mb-2">
                    <strong>Religion:</strong> <span className="text-muted">{modalUser.religion || "-"}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Education:</strong> <span className="text-muted">{modalUser.education || "-"}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Occupation:</strong> <span className="text-muted">{modalUser.occupation || "-"}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Community:</strong> <span className="text-muted">{modalUser.community || "-"}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Caste:</strong> <span className="text-muted">{modalUser.caste || "-"}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <strong>Subcaste:</strong> <span className="text-muted">{modalUser.subcaste || "-"}</span>
                  </div>
                </div>

                <hr />
                <h6
                  className="fw-bold ps-3 mb-3"
                  style={{
                    fontSize: "1rem",
                    borderLeft: "4px solid #A268FF",
                    color: "#A268FF"
                  }}
                >
                  Family Details
                </h6>
                <p><strong>Father:</strong> {modalUser.fathername || "-"} ({modalUser.fatheroccupation || "-"})</p>
                <p><strong>Mother:</strong> {modalUser.mothername || "-"} ({modalUser.motheroccupation || "-"})</p>
                <p><strong>Address:</strong> {modalUser.address1 || ""} {modalUser.address2 || ""}</p>
                <hr />
                <h6
                  className="fw-bold ps-3 mb-3"
                  style={{
                    fontSize: "1rem",
                    borderLeft: "4px solid #A268FF",
                    color: "#A268FF"
                  }}
                >
                  Childern Details
                </h6>
                <p><strong>Has Children:</strong> {modalUser.hasChildren || "-"}</p>
                {modalUser.children && modalUser.children.length > 0 && (
                  <ul className="list-unstyled ps-3">
                    {modalUser.children.map((c, idx) => (
                      <li key={idx} className="mb-1">
                        {c.name} - {c.age} years - {c.gender}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </Modal.Body>

      </Modal>
      <Modal show={showProfileModal} onHide={closeProfileModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{user?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {user && (
            <div className="row">
              <div className="col-md-4 text-center">
                <img
                  src={
                    user.profilePhoto
                      ? `http://localhost:5000/${user.profilePhoto}`
                      : "https://via.placeholder.com/300x300?text=No+Image"
                  }
                  alt={user.name}
                  className="img-fluid rounded shadow mb-3"
                  style={{ maxHeight: "250px", objectFit: "cover" }}
                />
                <h5 className="fw-bold mt-2">{user.name}</h5>
                <p className="text-muted">{user.age ? `${user.age} years` : "-"} | {user.religion || "-"}</p>
              </div>

              <div className="col-md-8">
                <h6
                  className="fw-bold ps-3 mb-3"
                  style={{ borderLeft: "4px solid #A268FF", color: "#A268FF" }}
                >
                  Personal Details
                </h6>
                <p><strong>Education:</strong> {user.education || "-"}</p>
                <p><strong>Occupation:</strong> {user.occupation || "-"}</p>
                <p><strong>Community:</strong> {user.community || "-"}</p>
                <p><strong>Caste:</strong> {user.caste || "-"}</p>
                <p><strong>Subcaste:</strong> {user.subcaste || "-"}</p>
                <p><strong>Address:</strong> {user.address1 || ""} {user.address2 || ""}</p>

                {/* Family Details */}
                <h6
                  className="fw-bold ps-3 mb-3 mt-4"
                  style={{ borderLeft: "4px solid #A268FF", color: "#A268FF" }}
                >
                  Family Details
                </h6>
                <p><strong>Father Name:</strong> {user.fathername || "-"}</p>
                <p><strong>Father Occupation:</strong> {user.fatheroccupation || "-"}</p>
                <p><strong>Mother Name:</strong> {user.mothername || "-"}</p>
                <p><strong>Mother Occupation:</strong> {user.motheroccupation || "-"}</p>

                {/* Children */}
                {user.hasChildren && (
                  <>
                    <h6
                      className="fw-bold ps-3 mb-3 mt-4"
                      style={{ borderLeft: "4px solid #dc3545", color: "#dc3545" }}
                    >
                      Children
                    </h6>
                    {user.children && user.children.length > 0 ? (
                      <ul>
                        {user.children.map((c, idx) => (
                          <li key={idx}>{c.name} - {c.age} years - {c.gender}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>No children details available</p>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </Modal.Body>

      </Modal>
      <div style={{ backgroundColor: "#F5F5F5" }}><Footer /></div>

    </>
  );
};

export default Home;
