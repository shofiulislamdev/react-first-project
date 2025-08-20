import React from 'react'
import logo from "../../assets/logoo.png"

const Navbar = () => {
    return (

        <><nav className="navbar navbar-expand-lg">
            <div className="container">
                <a className="navbar-brand" href="#">
                    <img src={logo} alt="#logo" />
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav  mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link white active" aria-current="page" href="index.html">Home</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="about.html">About us</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="features.html">Features</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="pricing.html">Pricing</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="fqa.html">FAQ</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link extra active" aria-current="page" href="blog.html">Blog</a>
                        </li>

                    </ul>
                    <button><a href="contact.html">Contact us</a></button>
                </div>
            </div>
        </nav></>
    )
}

export default Navbar