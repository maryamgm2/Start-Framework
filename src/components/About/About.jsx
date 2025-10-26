import Navbar from "../Navbar/Navbar"
import Footer from "../Footer/Footer"
export default function About() {
    return (
        <>
            <Navbar />
            <div className="about-inner">
                <div className="container d-flex flex-column justify-content-center align-items-center vh-100 p-4">
                    <h2 className="fw-bold text-white text-uppercase fs-1 mb-3">about component</h2>
                    <div className="d-flex justify-content-center align-items-center mb-3">
                        <div className=" line me-3 bg-white"></div>
                        <i className="fa-solid fa-star text-white"></i>
                        <div className=" line ms-3 bg-white"></div>
                    </div>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="col-inner text-start text-white">
                                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                            </div>
                        </div>
                         <div className="col-md-6">
                            <div className="col-inner text-start text-white">
                                <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}
