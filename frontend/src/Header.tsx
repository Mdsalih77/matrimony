import React from 'react'

const Header = () => {
    return (
        <>
            <div className=' mt-3' style={{ width: "100%", height: "50px", backgroundColor: "#A268FF", borderRadius: "20px", paddingTop: "8px" }}>
              <div className='container'>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h4>DELTA MATRINOMY</h4>
                    </div>
                    <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
                        <p>Profile</p>
                        <p>Logout</p>
                    </div>
                </div>
                </div>
            </div>
        </>
    )
}

export default Header