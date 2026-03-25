import React, { ChangeEvent, FormEvent, useState } from 'react'
import Footer from './Footer'
import photo from './photo.jpg';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faAt, faPhone, faCalendar, faKey } from "@fortawesome/free-solid-svg-icons";

interface FormData {
    name: string;
    email: string;
    number: number;
    dob: string;
    password: string;
}

const Userregister = () => {

    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        number: 0,
        dob: "",
        password: "",
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                await res.json();
                setFormData({
                    name: "", email: "", number: 0,
                    dob: "",
                    password: "",
                });
            } else {
                alert("Failed to send message ");
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error(error);
                alert("Error: " + error.message);
            } else {
                console.error("Unknown error", error);
                alert("An unexpected error occurred");
            }
        }
    };

    const nav = useNavigate()

    const onnavig = () => nav('/userlogin')
    const onnavi = () => nav('/Useroccupation')

    return (
        <>
            <div className="box">
                <h4 ><b>DELTA MATRIMONY</b></h4>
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
                <form action="" className="form_main" onSubmit={handleSubmit}>
                    <p className="heading" style={{ textDecoration: 'underline' }}>Register</p>
                    <p>Find your soulmate</p>

                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className='inputIcon' />
                        <input
                            type="text"
                            className="inputField"
                            id="Name"
                            placeholder="Name"
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faAt} className='inputIcon' />
                        <input
                            type="email"
                            className="inputField"
                            id="Email"
                            name='email'
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faPhone} className='inputIcon' />
                        <input
                            type="number"
                            className="inputField"
                            id="phnum"
                            name='number'
                            value={formData.number}
                            onChange={handleChange}
                            placeholder="phnum"
                        />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faCalendar} className='inputIcon' />
                        <input
                            type="date"
                            className="inputField"
                            id="Dob"
                            name='dob'
                            placeholder="Dob"
                            value={formData.dob}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faKey} className='inputIcon' />
                        <input
                            type="password"
                            className="inputField"
                            id="password"
                            placeholder="Password"
                            name='password'
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <p>Do you have an account</p>
                    <p onClick={onnavig}>Login here</p>
                    <button id="button" type="button" onClick={onnavi}> Submit</button>
                </form>
            </div><br />
            <div className="container my-5">
                <div className="d-flex flex-wrap justify-content-center gap-5">
                    <div className="card d-flex align-items-center p-3" style={{ width: '300px' }}>
                        <h5>About Us</h5>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla illum
                            dicta cum a. Repellat distinctio quod suscipit commodi tempora ipsum.
                            Iure at ab neque tenetur, corrupti blanditiis corporis quisquam quis.
                            Ab delectus saepe labore eligendi, dolorum dolor velit fuga, unde
                            quisquam consequatur officia architecto ipsam obcaecati maiores expedita
                            aperiam alias.
                        </p>
                    </div>

                    <div className="card d-flex align-items-center p-3" style={{ width: '300px' }}>
                        <h5>Our Mission</h5>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla illum
                            dicta cum a. Repellat distinctio quod suscipit commodi tempora ipsum.
                            Iure at ab neque tenetur, corrupti blanditiis corporis quisquam quis.
                            Ab delectus saepe labore eligendi, dolorum dolor velit fuga, unde
                            quisquam consequatur officia architecto ipsam obcaecati maiores expedita
                            aperiam alias.
                        </p>
                    </div>

                    <div className="card d-flex align-items-center p-3" style={{ width: '300px' }}>
                        <h5>Why Choose Us</h5>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla illum
                            dicta cum a. Repellat distinctio quod suscipit commodi tempora ipsum.
                            Iure at ab neque tenetur, corrupti blanditiis corporis quisquam quis.
                            Ab delectus saepe labore eligendi, dolorum dolor velit fuga, unde
                            quisquam consequatur officia architecto ipsam obcaecati maiores expedita
                            aperiam alias.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Userregister