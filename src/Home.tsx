import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Home = () => {
  return (
    <>
      <Header />
      <div className="container-fluid mt-4">
        <div className="row">

          <div className="col-2">
            <div
              style={{
                width: "225px",
                height: "100vh",
                borderRadius: "10px",
                boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                backgroundColor: "white",
                padding: "20px",
                textAlign: "start",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <h6 style={{ margin: "0" }}>Filter</h6>
              <div
                style={{
                  width: "100%",
                  height: "3px",
                  backgroundColor: "black",
                }}
              ></div>
            </div>
          </div>

          <div className="col-10">
            <div
              id="carouselExampleFade"
              className="carousel slide carousel-fade mb-4"
              style={{ borderRadius: "10px", overflow: "hidden" }}
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="https://th.bing.com/th/id/OIP.slb-SoehLNllNnHwQiuSfQHaEK?w=302&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                    className="d-block w-100"
                    alt="Slide 1"
                    style={{ height: "400px", objectFit: "cover" }}
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://th.bing.com/th/id/OIP.wuKNzPv9E_ICXmhx0kbvowHaEK?w=302&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                    className="d-block w-100"
                    alt="Slide 2"
                    style={{ height: "400px", objectFit: "cover" }}
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://th.bing.com/th/id/OIP.u0WHasi1P5Xtn7zetX-avQHaEK?w=265&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                    className="d-block w-100"
                    alt="Slide 3"
                    style={{ height: "400px", objectFit: "cover" }}
                  />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleFade"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleFade"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>

            <div className="row" style={{ gap: "50px" }}>

              <div
                className="col-2"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                  padding: "15px",
                  textAlign: "start",
                }}
              >
                <img src="https://picsum.photos/200/150?random=1" alt="Card 1" style={{  width: "100%",  borderRadius: "10px",  marginBottom: "10px",  objectFit: "cover",
                  }}
                />
                <h6>Card 1</h6>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  This is a description for card 1.
                </p>
              </div>

              <div
                className="col-2"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                  padding: "15px",
                  textAlign: "start",
                }}
              >
                <img
                  src="https://picsum.photos/200/150?random=2"
                  alt="Card 2"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                  }}
                />
                <h6>Card 2</h6>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  This is a description for card 2.
                </p>
              </div>

              <div
                className="col-2"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                  padding: "15px",
                  textAlign: "start",
                }}
              >
                <img
                  src="https://picsum.photos/200/150?random=3"
                  alt="Card 3"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                  }}
                />
                <h6>Card 3</h6>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  This is a description for card 3.
                </p>
              </div>

              <div
                className="col-2"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                  padding: "15px",
                  textAlign: "start",
                }}
              >
                <img
                  src="https://picsum.photos/200/150?random=4"
                  alt="Card 4"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                  }}
                />
                <h6>Card 4</h6>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  This is a description for card 4.
                </p>
              </div>
                          <div
                className="col-2"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px 2px rgba(0, 0, 0, 0.25)",
                  padding: "15px",
                  textAlign: "start",
                }}
              >
                <img
                  src="https://picsum.photos/200/150?random=4"
                  alt="Card 4"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    marginBottom: "10px",
                    objectFit: "cover",
                  }}
                />
                <h6>Card 4</h6>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  This is a description for card 4.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
      <div className='mt-3'>
        <Footer/>
      </div>
    </>
  );
};

export default Home;
