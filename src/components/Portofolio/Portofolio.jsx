import Card from "../Card/Card.jsx";
import Footer from "../Footer/Footer.jsx";
import Navbar from "../Navbar/Navbar.jsx";
import Img1 from "../../assets/imgs/images/poert1.png"
import Img2 from "../../assets/imgs/images/port2.png"
import Img3 from "../../assets/imgs/images/port3.png"

export default function Portofolio() {
  return (
    <>
      <Navbar />
      <div className="portofolio-inner bg-white d-flex flex-column justify-content-center align-items-center min-vh-100 text-center mt-5 pt-5">
        <div className="container">
          <h2 className="fw-bold text-center text-uppercase fs-1 pt-3 mb-4">portfolio component</h2>
          <div className="d-flex justify-content-center align-items-center mb-3">
            <div className="line me-3"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line ms-3"></div>
          </div>

          <div className="row gy-5 mb-5 pb-5">
            <div className="col-lg-4 col-md-6"><Card img={Img1} alt="House" /></div>
            <div className="col-lg-4 col-md-6"><Card img={Img2} alt="Pie" /></div>
            <div className="col-lg-4 col-md-6"><Card img={Img3} alt="Circus" /></div>
            <div className="col-lg-4 col-md-6"><Card img={Img1} alt="House" /></div>
            <div className="col-lg-4 col-md-6"><Card img={Img2}alt="Pie" /></div>
            <div className="col-lg-4 col-md-6"><Card img={Img3} alt="Circus" /></div>
          </div>
        </div>
      </div>
      <Footer />



    </>
  )
}
