import React from 'react'
import Bd from "../../assets/building.png"
import "./Building.css"

const Building = () => {
    return (
        <div>
            <section id="building">

                <div className="container">

                    <div className="building-details d-flex">

                        <div className="building-left">
                            <img src={Bd} alt="#building"/>

                                <div className="building-left-txt">

                                    <p className="building-left-txt-one">Building stellar websites for early startups</p>
                                    <p className="building-left-txt-two">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                        eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.</p>

                                </div>
                        </div>


                        <div className="building-right">

                            <div className="building-right-documents">

                                <p className="building-right-txt-one">Send inquiry</p>

                                <p className="building-right-txt-two">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                                    do eiusmod tempor incididunt ut labore.</p>

                                    

                                <input className="email" type="text" placeholder='Email' />

                                {/* <p className="email">Email</p> */}

                                {/* <p className="paste">Paste your Figma design URL</p> */}

                                <input className="paste" type="text" placeholder='Paste your Figma design URL' />


                                <button>Send an Inquiry</button>

                                <p className="building-right-txt-three">Get in touch with us 
                                    {/* <i className="fa-solid fa-arrow-right"></i> */}
                                </p>



                            </div>

                        </div>

                    </div>

                </div>

            </section>
        </div>
    )
}

export default Building