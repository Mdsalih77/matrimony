import React, { ChangeEvent, FormEvent, useState } from 'react'
import pho from "./photo2.jpg"
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faUser, faAt, faPhone, faCalendar, faKey } from "@fortawesome/free-solid-svg-icons";


interface FormData {
    occupation: string;
    workinglocation: string;
    fatheroccupation: string;
    motheroccupation: string;
}

const Useroccupation = () => {
    const nav = useNavigate()

    const onnavig = () => {
        nav('/Userdetail')
    }

    const [formData, setFormData] = useState<FormData>({
        occupation: "",
        workinglocation: "",
        fatheroccupation: "",
        motheroccupation: "",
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
                     occupation: "",
        workinglocation: "",
        fatheroccupation: "",
        motheroccupation: ""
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

    return (


        <>
            <div style={{ marginTop: "180px" }}>
                <div className='all'>
                    <div className='one'></div>
                    <div className='two' onClick={() => nav('/')}><p>1</p></div>
                    <div className='one'></div>
                    <div className='three'><p>2</p></div>
                    <div className='one'></div>
                    <div className='three'><p>3</p></div>
                    <div className='one'></div>
                    <div className='three'><p>4</p></div>
                    <div className='one'></div>
                    <div className='three'><p>5</p></div>
                    <div className='one'></div>
                    <div className='three'><p>6</p></div>
                    <div className='one'></div>
                </div><br />

                <div className="card mb-3 mx-auto" style={{ maxWidth: "540px" }}>
                    <div className="row g-0 align-items-center text-center">
                        <div className="col-12 col-md-4">
                            <img
                                src={pho}
                                className="img-fluid rounded-start w-100"
                                alt="..."
                            />
                        </div>

                        <div className="col-12 col-md-8 d-flex flex-column justify-content-center">
                            <div className="card-body">
                                <h5 className="card-title">Education Details</h5>
                                    <div className="inputContainer">
                                        <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                        <input
                                            type="text"
                                            className="inputField"
                                            id="Name"
                                            placeholder="occupation"
                                            name='occupation'
                                            value={formData.occupation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="inputContainer">
                                       <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                        <input
                                            type="text"
                                            className="inputField"
                                            id="Name"
                                            placeholder="working location"
                                            name='workinglocation'
                                            value={formData.workinglocation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="inputContainer">
                                        <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                        <input
                                            type="text"
                                            className="inputField"
                                            id="Name"
                                            placeholder="father occupation"
                                            name='fatheroccupation'
                                            value={formData.fatheroccupation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="inputContainer">
                                         <FontAwesomeIcon icon={faUser} className='inputIcon' />
                                        <input
                                            type="text"
                                            className="inputField"
                                            id="Name"
                                            placeholder="mother occupation"
                                            name='motheroccupation'
                                            value={formData.motheroccupation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <button className="buttons" type="button" onClick={() => nav('/')}>
                                            <FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back
                                        </button>
                                        <button id="button" type="button" onClick={onnavig}>
                                            Next&nbsp;<FontAwesomeIcon icon={faArrowRight} />
                                        </button>
                                    </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Useroccupation
