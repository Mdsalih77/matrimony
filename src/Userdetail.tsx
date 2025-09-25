import React from 'react'
import pho from "./photo2.jpg"
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot ,faUser ,faArrowLeft ,faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Userdetail = () => {
     const nav = useNavigate()

   const onnavig = ()=>{
    nav('/UserDetails')
   }
  return (
    <>
      <div style={{ marginTop: "80px" }}>
                        <div className='all'>
                    <div className='one'>

                    </div>
                    <div className='two' >
                        <p>1</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='two' onClick={()=>nav('/useroccupation')}>
                        <p>2</p>
                    </div>
                    <div className='one'>

                    </div>
                    <div className='three'>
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
              <div className="card-body">
                <h5 className="card-title">Family Details</h5>
                <p className="card-text">
                  <form action="" >
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className='inputIcon'/>
                      <input
                        type="text"
                        className="inputField"
                        id="username"
                        placeholder="Father Name"
                      />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className='inputIcon'/>

                      <input
                        type="text"
                        className="inputField"
                        id="username"
                        placeholder="Mother Name"
                      />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faLocationDot} className='inputIcon'/>

                      <div className="selectContainer">
                        <select className="selectField">
                          <option value="">--place--</option>
                          <option value="myself">myself</option>
                          <option value="groom">brother</option>
                          <option value="guest">sister</option>
                          <option value="guest">daughter</option>
                          <option value="guest">son</option>
                        </select>
                      </div>
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faLocationDot} className='inputIcon'/>

                      <div className="selectContainer">
                        <select className="selectField">
                          <option value="">--District--</option>
                          <option value="myself">myself</option>
                          <option value="groom">brother</option>
                          <option value="guest">sister</option>
                          <option value="guest">daughter</option>
                          <option value="guest">son</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <div className="inputContainer">
                        <div className="textAreaContainer">
                          <textarea
                            className="textAreaField"
                            rows={4}
                            placeholder="Address Line 1"
                          ></textarea>
                        </div>
                      </div>
                      <div className="inputContainer">
                        <div className="textAreaContainer">
                          <textarea
                            className="textAreaField"
                            rows={4}
                            placeholder="Address Line 1"
                          ></textarea>
                        </div>
                      </div>
                    </div>
                    <div style={{display:'flex', gap:'5px'}}>
                                        <button className="buttons" type="button" onClick={()=>nav('/useroccupation')}><FontAwesomeIcon icon={faArrowLeft} />&nbsp; Back</button>
                    <button id="button" type="button" onClick={onnavig}>Next&nbsp;<FontAwesomeIcon icon={faArrowRight} /></button>
                     </div>

                  </form>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Userdetail