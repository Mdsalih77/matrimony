import React, { useState } from 'react'
import pho from "./photo2.jpg"
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faAt, faPhone, faCalendar, faKey, faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";


const Marriage = () => {
    const nav = useNavigate()

    const onnavig = () => {
        nav('')
    }

    const [firstmarriage, setfirstmarriage] = useState(false);
    const [secondmarriage, setsecondmarriage] = useState(false);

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
                    <div className='two'>
                        <p>3</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two'>
                        <p>4</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two' onClick={() => nav('/religion')}>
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
                <div className="card mb-3 mx-auto" style={{ maxWidth: "640px" }}>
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
                                <h5 className="card-title">Marriage Type</h5>
                                <p className="card-text">
                                    <form action="" >
                                        <div className="inputContainer">
                                            <div className="radioGroup">
                                                <label className="radioLabel">
                                                    <input
                                                        type="radio"
                                                        name="maritalStatus"
                                                        value="new"
                                                        className="radioField"
                                                        onChange={(e) => setfirstmarriage(e.target.checked)}

                                                    />
                                                    <span>New Marriage</span>
                                                </label>

                                                <label className="radioLabel">
                                                    <input
                                                        type="radio"
                                                        name="maritalStatus"
                                                        value="divorced"
                                                        className="radioField"
                                                        onChange={(e) => setsecondmarriage(e.target.checked)}
                                                    />
                                                    <span>Second Marriage</span>
                                                </label>
                                            </div>
                                        </div>
                                        {
                                            secondmarriage && (
                                                <div className="inputContainer">
                                                    <div className="radioGroup">
                                                        <label className="radioLabel">
                                                            <input
                                                                type="radio"
                                                                name="maritalStatus"
                                                                value="new"
                                                                className="radioField"

                                                            />
                                                            <span>Male</span>
                                                        </label>

                                                        <label className="radioLabel">
                                                            <input
                                                                type="radio"
                                                                name="maritalStatus"
                                                                value="divorced"
                                                                className="radioField"
                                                            />
                                                            <span>Female</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                
                                            )
                                        }{
                                            secondmarriage && (
                                                          <div className="inputContainer">
                                                    <div className="radioGroup">
                                                        <label className="radioLabel">
                                                            <input
                                                                type="radio"
                                                                name="maritalStatus"
                                                                value="new"
                                                                className="radioField"

                                                            />
                                                            <span>With child</span>
                                                        </label>

                                                        <label className="radioLabel">
                                                            <input
                                                                type="radio"
                                                                name="maritalStatus"
                                                                value="divorced"
                                                                className="radioField"
                                                            />
                                                            <span>Without child</span>
                                                        </label>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        <p>Add your image</p>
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
                                            <div className="checkboxGroup">
                                                <label className="checkboxLabel">
                                                    <input
                                                        type="checkbox"
                                                        className="checkboxField"
                                                    />
                                                    <span>Show your image in profile</span>
                                                </label>

                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', gap: '5px' }}>
                                            <button className="buttons" type="button" onClick={() => nav('/religion')}><FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back</button>
                                            <button id="button" type="button" onClick={onnavig}>Submit&nbsp;<FontAwesomeIcon icon={faArrowRight} /></button>
                                        </div>  </form>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Marriage