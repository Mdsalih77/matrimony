import React, { useState } from "react";
import pho from "./photo2.jpg";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser ,faAt, faPhone, faCalendar , faKey ,faArrowLeft ,faArrowRight ,faPlus} from "@fortawesome/free-solid-svg-icons";

const UserDetails = () => {
  const nav = useNavigate()

  const onnavig = () => {
    nav('/Religion')
  }
  const [showBrother, setShowBrother] = useState(false);
  const [showSister, setShowSister] = useState(false);

  return (
    <>
      <div style={{ marginTop: "180px" }}>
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
                    <div className='two' onClick={()=>nav('/userdetail')}>
                        <p>3</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='three'>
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
              <div className="card-body" >
                <h5 className="card-title">Family Details</h5>

                <form >
                  <div className="inputContainer">
                    <div className="checkboxGroup">
                      <label className="checkboxLabel">
                        <input
                          type="checkbox"
                          className="checkboxField"
                          onChange={(e) => setShowBrother(e.target.checked)}
                        />
                        <span>Brother</span>
                      </label>
                      <label className="checkboxLabel">
                        <input
                          type="checkbox"
                          className="checkboxField"
                          onChange={(e) => setShowSister(e.target.checked)}
                        />
                        <span>Sister</span>
                      </label>
                    </div>
                  </div>

                  {showBrother && (
                    <>
                      <div className="inputContainer">
                        <div className="radioGroup">
                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Elder"
                              className="radioField"
                            />
                            <span>Elder brother</span>
                          </label>

                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Younger"
                              className="radioField"
                            />
                            <span>Younger brother</span>
                          </label>
                        </div>
                      </div>

                      <div className="inputContainer">
                        <div className="selectContainer">
                          <select className="selectField">
                            <option value="">Brother occupation</option>
                            <option value="engineer">Engineer</option>
                            <option value="doctor">Doctor</option>
                            <option value="business">Business</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="inputContainer">
                        <div className="radioGroup">
                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Elder"
                              className="radioField"
                            />
                            <span>Married</span>
                          </label>

                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Younger"
                              className="radioField"
                            />
                            <span>Unmarried</span>
                          </label>
                        </div>
                      </div>
                      <button id="button" type="button" ><FontAwesomeIcon icon={faPlus} />&nbsp;Add</button>
                    </>
                  )}

                  {showSister && (
                    <>
                      <div className="inputContainer">
                        <div className="radioGroup">
                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="sisterRole"
                              value="Elder"
                              className="radioField"
                            />
                            <span>Elder sister</span>
                          </label>

                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="sisterRole"
                              value="Younger"
                              className="radioField"
                            />
                            <span>Younger sister</span>
                          </label>
                        </div>
                      </div>

                      <div className="inputContainer">
                        <div className="selectContainer">
                          <select className="selectField">
                            <option value="">Sister occupation</option>
                            <option value="teacher">Teacher</option>
                            <option value="doctor">Doctor</option>
                            <option value="homemaker">Homemaker</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="inputContainer">
                        <div className="radioGroup">
                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Elder"
                              className="radioField"
                            />
                            <span>Married</span>
                          </label>

                          <label className="radioLabel">
                            <input
                              type="radio"
                              name="brotherRole"
                              value="Younger"
                              className="radioField"
                            />
                            <span>Unmarried</span>
                          </label>
                        </div>
                      </div>
                      <button id="button" type="button" ><FontAwesomeIcon icon={faPlus} />&nbsp;Add</button>
                    </>
                  )}

                  <div className="inputContainer">
                    <div className="selectContainer">
                      <select className="selectField">
                        <option value="">Father occupation</option>
                        <option value="farmer">Farmer</option>
                        <option value="business">Business</option>
                        <option value="government">Government Job</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="inputContainer">
                    <div className="selectContainer">
                      <select className="selectField">
                        <option value="">Mother occupation</option>
                        <option value="homemaker">Homemaker</option>
                        <option value="teacher">Teacher</option>
                        <option value="doctor">Doctor</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button className="buttons" type="button" onClick={()=>nav('/userdetail')}><FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back</button>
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

export default UserDetails;
