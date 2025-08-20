import React from 'react'
import Viewcardone from "../../assets/viewcardone.png"
import Viewcardtwo from "../../assets/viewcardtwo.png"
import Viewcardthree from "../../assets/viewcardthree.png"

const View = () => {
    return (
        <div>
            <section id="view">

                <div className="container">

                    <div className="view-top d-flex">

                        <h3>View our projects</h3>

                        <div>
                            <p className="view-top-txt-one">View More 
                                {/* <i className="fa-solid fa-arrow-right"
                                style="color: #000000;"></i> */}
                                </p>
                        </div>

                    </div>

                    <div className="view-last">


                        <div className="row">

                            <div className="col-lg-8 view-last-left">

                                <img src={Viewcardone} alt="#viewcardone"/>

                                    <div className="view-last-left-txt">

                                        <h4>Workhub office Webflow Webflow Design</h4>

                                        <p className="view-last-left-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam </p>

                                        <p className="view-last-left-txt-three">View project 
                                            {/* <i className="fa-solid fa-arrow-right"
                                            style="color: #fcd980;"></i> */}
                                            </p>


                                    </div>

                            </div>

                            <div className="col-lg-4">
                                <div className="view-last-right-one">
                                    <img src={Viewcardtwo} alt="#viewcardtwo" />

                                        <div className="view-last-right-one-shadow">

                                            <p className="view-last-right-one-shadow-pone">Unisaas Website Design</p>

                                            <p className="view-last-right-one-shadow-ptwo">View project 
                                                {/* <i
                                                className="fa-solid fa-arrow-right" style="color: #fcd980;"></i> */}
                                                </p>

                                        </div>
                                </div>

                                <div className="view-last-right-one aa">
                                    <img src={Viewcardthree} alt="#viewcardthree" />

                                        <div className="view-last-right-one-shadow">

                                            <p className="view-last-right-one-shadow-pone">Unisaas Website Design</p>

                                            <p className="view-last-right-one-shadow-ptwo">View project 
                                                {/* <i
                                                className="fa-solid fa-arrow-right" style="color: #fcd980;"></i> */}
                                                </p>

                                        </div>
                                </div>

                            </div>

                        </div>



                    </div>

                </div>

            </section>
        </div>
    )
}

export default View