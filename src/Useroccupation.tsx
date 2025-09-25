import React from 'react'
import pho from "./photo2.jpg"
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";


const Useroccupation = () => {
    const nav = useNavigate()

    const onnavig = () => {
        nav('/Userdetail')
    }

    return (
        <>
            <div style={{ marginTop: "180px" }}>
                <div className='all'>
                    <div className='one'></div>
                    <div className='two'  onClick={() => nav('/')}><p>1</p></div>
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
                                <form action="">
                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--occupation--</option>
                                                <option value="driver">Driver</option>
                                                <option value="business">Business</option>
                                                <option value="sister">Sister</option>
                                                <option value="daughter">Daughter</option>
                                                <option value="son">Son</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--working location--</option>
                                                <option value="city1">City 1</option>
                                                <option value="city2">City 2</option>
                                                <option value="city3">City 3</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--Father occupation--</option>
                                                <option value="farmer">Farmer</option>
                                                <option value="teacher">Teacher</option>
                                                <option value="engineer">Engineer</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="inputContainer">
                                        <div className="selectContainer">
                                            <select className="selectField">
                                                <option value="">--Mother occupation--</option>
                                                <option value="homemaker">Homemaker</option>
                                                <option value="nurse">Nurse</option>
                                                <option value="teacher">Teacher</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '5px' }}>
                                        <button className="buttons" type="button" onClick={() => nav('/')}>
                                            <FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back
                                        </button>
                                        <button id="button" type="button" onClick={onnavig}>
                                            Next&nbsp;<FontAwesomeIcon icon={faArrowRight} />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Useroccupation
