import Navbar from "../Navbar/Navbar.jsx"
import Footer from "../Footer/Footer.jsx"
import Avatar from "../../assets/imgs/images/Avatar.svg"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="home">
        <div className="container d-flex flex-column justify-content-center align-items-center vh-100 p-5" >
            <div className="avatar "><img src={Avatar} alt="Avatar" className="w-100 mb-3" /></div>
          <h2 className="fw-bold text-white text-uppercase fs-1 mb-3">start Framework</h2>
          <div className="d-flex justify-content-center align-items-center mb-3">
            <div className=" line me-3 bg-white"></div>
            <i className="fa-solid fa-star text-white"></i>
            <div className=" line ms-3 bg-white"></div>
          </div>
          <p className="text-white mb-3">Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
