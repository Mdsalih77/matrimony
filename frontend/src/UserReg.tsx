import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";
import photo from "./photo.jpg";
import Footer from "./Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faKey } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

const API_URL = "http://localhost:5000/users";

const Login: React.FC = () => {
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checkingLogin, setCheckingLogin] = useState(true);
  const navigate = useNavigate();

 useEffect(() => {
  const loggedInUserRaw = localStorage.getItem("loggedInuser");

  if (loggedInUserRaw) {
    let user;
    try {
      user = JSON.parse(loggedInUserRaw); 
    } catch {
      localStorage.removeItem("loggedInuser");
      setCheckingLogin(false);
      return;
    }
    navigate("/home", { replace: true });
  } else {
    setCheckingLogin(false);
  }
}, [navigate]);

  if (checkingLogin) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.get(API_URL);
      const users = res.data;

      const matchedUser = users.find(
        (user: any) => user.email === email && user.password === password
      );

      if (!matchedUser) {
        alert("Invalid email or password!");
        return;
      }
      localStorage.setItem("loggedInuser", JSON.stringify(matchedUser));

      if (!matchedUser.approved) {
        localStorage.setItem("loggedInuser", JSON.stringify(matchedUser));
        navigate("/home", { replace: true });
      } else if (matchedUser.status !== "active") {
      } else {
        localStorage.setItem("loggedInuser", JSON.stringify(matchedUser));
        navigate("/home", { replace: true });
      }

    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert("Something went wrong. Try again!");
    }
  };
  return (
    <>
      <div className="box">
        <h4><b>DELTA MATRIMONY</b></h4>
        <img src={photo} alt="Delta" />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,96L48,96C96,96,192,96,288,128C384,160,480,224,576,224C672,224,768,160,864,149.3C960,139,1056,181,1152,213.3C1248,245,1344,267,1392,277.3L1440,288L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div>
        <form onSubmit={handleLogin} className="form_main">
          <p className="heading" style={{ textDecoration: "underline" }}>Login</p>
          <p>Welcome Back</p>

          <div className="inputContainer">
            <FontAwesomeIcon icon={faUser} className="inputIcon" />
            <input
              type="email"
              className="inputField"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="inputContainer">
            <FontAwesomeIcon icon={faKey} className="inputIcon" />
            <input
              type="password"
              className="inputField"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button id="button" type="submit">Submit</button>
          <a href="#" className="forgotLink">Forgot your password?</a>
        </form>
      </div><br />

      <div className="container my-5">
        <div className="d-flex flex-wrap justify-content-center gap-5">
          <div className="card d-flex align-items-center p-3" style={{ width: "300px" }}>
            <h5>About Us</h5>
            <p>We connect people for meaningful relationships and happy marriages.</p>
          </div>

          <div className="card d-flex align-items-center p-3" style={{ width: "300px" }}>
            <h5>Our Mission</h5>
            <p>Helping you find your perfect life partner with trust and transparency.</p>
          </div>

          <div className="card d-flex align-items-center p-3" style={{ width: "300px" }}>
            <h5>Why Choose Us</h5>
            <p>We value culture, tradition, and compatibility in every match we create.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
