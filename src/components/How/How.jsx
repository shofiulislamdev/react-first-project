import React from 'react'
import Pointerone from "../../assets/pointerone.png"
import Pointertwo from "../../assets/pointertwo.png"
import Pointerthree from "../../assets/pointerthree.png"
import Pointerfour from "../../assets/pointerfour.png"

const How = () => {
    return (
        <>
            <section id="how">

                <div className="container">

                    <div className="row">

                        <div className="col-lg-5">

                            <h2>How we work</h2>

                            <p className="how-txt-one">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                                tempor.</p>

                            <p className="how-txt-two">Get in touch with us 
                                {/* <i className="fa-solid fa-arrow-right"
                                style="color: #2405f2;"></i>  */}
                                </p>

                        </div>

                        <div className="col-lg-7">

                            <div className="d-flex">

                                <div>


                                    <div>
                                        <img src={Pointerone} alt="#pointerone"/>
                                            <p className="how-txt-three">Strategy</p>
                                            <p className="how-txt-four">Euismod faucibus turpis eu gravida mi. Pellentesque et velit
                                                aliquam .</p>
                                    </div>

                                    <div className="how-third">
                                        <img src={Pointerthree} alt="#pointerthree" />
                                            <p className="how-txt-three">Design</p>
                                            <p className="how-txt-four">Euismod faucibus turpis eu gravida mi. Pellentesque et velit
                                                aliquam .</p>
                                    </div>

                                </div>



                                <div className="how-right-right">


                                    <div>
                                        <img src={Pointertwo} alt="#pointertwo"/>
                                            <p className="how-txt-three">Wireframing</p>
                                            <p className="how-txt-four">Euismod faucibus turpis eu gravida mi. Pellentesque et velit
                                                aliquam .</p>
                                    </div>

                                    <div className="how-third">
                                        <img src={Pointerfour} alt="#pointerfour"/>
                                            <p className="how-txt-three">Development</p>
                                            <p className="how-txt-four">Euismod faucibus turpis eu gravida mi. Pellentesque et velit
                                                aliquam .</p>
                                    </div>

                                </div>


                            </div>



                        </div>

                    </div>



                </div>

            </section>
        </>
    )
}

export default How