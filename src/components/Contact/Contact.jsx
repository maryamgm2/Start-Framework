import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

export default function Contact() {
    return (
        <>
            <Navbar />
            <div className="contact-inner bg-white d-flex flex-column justify-content-center align-items-center vh-100 text-center">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12 col-lg-6 mx-auto">
                            <div className="col-inner">
                                <h2 className="fw-bold text-uppercase fs-1 mb-3 mt-5">contact section</h2>

                                <div className="d-flex justify-content-center align-items-center mb-3">
                                    <div className="line me-3"></div>
                                    <i className="fa-solid fa-star"></i>
                                    <div className="line ms-3"></div>
                                </div>

                                <form>
                                    <div className="form-floating mb-3">
                                        <input type="text" className="form-control border-0 border-bottom mb-3" id="userName" placeholder="userName" />
                                        <label htmlFor="userName">userName</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input type="number" className="form-control border-0 border-bottom mb-3" id="userAge" placeholder="userAge" />
                                        <label htmlFor="userAge">userAge</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input type="email" className="form-control border-0 border-bottom mb-3" id="userEmail" placeholder="userEmail" />
                                        <label htmlFor="userEmail">userEmail</label>
                                    </div>

                                    <div className="form-floating">
                                        <input type="password" className="form-control border-0 border-bottom mb-3" id="userPassword" placeholder="userPassword" />
                                        <label htmlFor="userPassword">userPassword</label>
                                    </div>
                                    <div className="text-start mt-4">
                                        <button className="btn btn-primary">send Message</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}
