import { NavLink } from "react-router";

export default function Navbar() {
    return (<>
        <nav className="navbar navbar-expand-lg bg-body-navy fixed-top">
            <div className="container">
                <NavLink className="navbar-brand text-uppercase fs-2 fw-bold text-white" to="#">Start Framework</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto text-uppercase fw-bold">
                        <li className="nav-item mx-2">
                            <NavLink className="nav-link" aria-current="page" to="/about">About</NavLink>
                        </li>
                        <li className="nav-item mx-2">
                            <NavLink className="nav-link" to="/portofolio">Portofolio</NavLink>
                        </li>
                        <li className="nav-item mx-2">
                            <NavLink className="nav-link" to="/contact">Contact</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>


    </>)
}

