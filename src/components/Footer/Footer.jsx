import React from 'react'

import Footerlogo from "../../assets/footerlogo.png"

const Footer = () => {
  return (
    <>
    <footer id="footer">

        <div className="container">

            <div className="row">

                <div className="col-lg-6">

                    <img src={Footerlogo} alt="footerlogo"/>

                    <p className="footer-txt-one">We are always open to discuss your project and improve your online
                        presence.
                    </p>

                    <div className="d-flex">

                        <div className="footer-left-last d-flex">

                            <div>

                                <p className="footer-txt-two">Email me at</p>

                                <p className="footer-txt-three">contact@website.com</p>

                            </div>

                            <div className="uu">

                                <p className="footer-txt-two">Call us</p>

                                <p className="footer-txt-three">0927 6277 28525</p>

                            </div>



                        </div>




                    </div>



                </div>


                <div className="col-lg-6">

                    <p className="footer-right-txt-one">Lets Talk!</p>

                    <p className="footer-right-txt-two">We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.</p>

                    {/* <i className="fa-brands fa-facebook" style="color: #ffffff;"></i>
                    <i className="fa-brands fa-twitter" style="color: #ffffff;"></i>
                    <i className="fa-brands fa-instagram" style="color: #ffffff;"></i>
                    <i className="fa-brands fa-linkedin" style="color: #ffffff;"></i> */}

                </div>

            </div>

        </div>

    </footer>
    </>
  )
}

export default Footer