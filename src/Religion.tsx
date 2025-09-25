import React, { useState } from "react";
import pho from "./photo2.jpg";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser ,faAt, faPhone, faCalendar , faKey ,faArrowLeft ,faArrowRight  } from "@fortawesome/free-solid-svg-icons";

const Religion = () => {
    const nav = useNavigate()

    const onnavig = () => {
        nav('/Marriage')
    }
    const [religion, setReligion] = useState("");

    return (
        <>
            <div style={{ marginTop: "150px" }}>
                                        <div className='all'>
                    <div className='one'>

                    </div>
                    <div className='two'>
                        <p>1</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two'>
                        <p>2</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two' onClick={()=>nav('/userdetails')}>
                        <p>3</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two'>
                        <p>4</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='three'>
                        <p>5</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='three'>
                        <p>6</p>
                    </div>
                    <div className='one'>

                    </div>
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
                                <h5 className="card-title">Religion Details</h5>

                                <form>
                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select
                                                className="selectField"
                                                value={religion}
                                                onChange={(e) => setReligion(e.target.value)}
                                            >
                                                <option value="">--Religion--</option>
                                                <option value="muslim">Muslim</option>
                                                <option value="hindu">Hindu</option>
                                                <option value="christian">Christian</option>
                                            </select>
                                        </div>
                                    </div>

                                    {religion === "hindu" && (
                                        <>
                                            <p>Are you interested in astrology?</p>
                                            <div className="inputContainer">
                                                <div className="radioGroup">
                                                    <label className="radioLabel">
                                                        <input
                                                            type="radio"
                                                            name="astrologyInterest"
                                                            value="Yes"
                                                            className="radioField"
                                                        />
                                                        <span>Yes</span>
                                                    </label>

                                                    <label className="radioLabel">
                                                        <input
                                                            type="radio"
                                                            name="astrologyInterest"
                                                            value="No"
                                                            className="radioField"
                                                        />
                                                        <span>No</span>
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="inputContainer">
                                                <div className="selectContainer">
                                                    <select className="selectField">
                                                        <option value="">--Laknam--</option>
                                                        <option value="aries">Aries</option>
                                                        <option value="taurus">Taurus</option>
                                                        <option value="gemini">Gemini</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="inputContainer">
                                                <div className="selectContainer">
                                                    <select className="selectField">
                                                        <option value="">--Natchathiram--</option>
                                                        <option value="ashwini">Ashwini</option>
                                                        <option value="bharani">Bharani</option>
                                                        <option value="krittika">Krittika</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                    <div className="inputContainer">
                                        <div className="fileContainer">
                                            <input
                                                type="file"
                                                className="fileInput"
                                                id="fileUpload"
                                            />
                                            <label htmlFor="fileUpload" className="fileLabel">
                                                Choose File
                                            </label>
                                            <span className="fileName" id="fileName">No file chosen</span>
                                        </div>
                                    </div>


                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--Community--</option>
                                                <option value="bc">BC</option>
                                                <option value="mbc">MBC</option>
                                                <option value="sc">SC</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--Caste--</option>
                                                <option value="caste1">Caste 1</option>
                                                <option value="caste2">Caste 2</option>
                                                <option value="caste3">Caste 3</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <button className="buttons" type="button" onClick={()=>nav('/userdetails')}><FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back</button>
                                        <button id="button" type="button" onClick={onnavig}>Next&nbsp;<FontAwesomeIcon icon={faArrowRight} /></button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Religion;
