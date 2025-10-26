export default function Footer() {
    return (<>
        <div className="container-fluid text-white text-center" id="footer">
            <div className="row p-5">
                <div className="col-md-4">
                    <div className="footer-inner my-5">
                        <h2 className="text-uppercase mb-1 fw-semibold fs-3">Location</h2>
                        <p className="mb-1">2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="footer-inner my-5">
                        <h2 className="text-uppercase mb-2 fw-semibold fs-3">Around The Web</h2>
                        <div className="Icons d-flex justify-content-center align-items-center">
                            <i className="fa-brands fa-facebook ms-2"></i>
                            <i className="fa-brands fa-twitter ms-2"></i>
                            <i className="fa-brands fa-linkedin-in ms-2"></i>
                            <i className="fa-solid fa-globe ms-2"></i>
                        </div>
                    </div>

                </div>
                <div className="col-md-4">
                    <div className="footer-inner my-5">
                        <h2 className="text-uppercase mb-1 fw-semibold fs-3">About Freelancer</h2>
                        <p className="mb-1">Freelance is a free to use, licensed Bootstrap theme created</p>
                        <p>by Route</p>
                    </div>
                </div>

            </div>
            <div className="row">
                <div className="col-md-12 px-0">
                    <div className="inner d-flex justify-content-center align-items-center p-4 m-0">
                        <p className="mb-0">Copyright © Your Website 2021</p>
                    </div>
                </div>
            </div>
        </div>

    </>
    )
}
