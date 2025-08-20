import React from 'react'

import Featureone from "../../assets/featuiconone.png"
import Featuretwo from "../../assets/featuiconetwo.png"
import Featurethree from "../../assets/featuiconthree.png"
import Featurefour from "../../assets/featuiconfour.png"
import Featurefive from "../../assets/featuiconfive.png"
import Featuresix from "../../assets/featuiconsix.png"

const Feature = () => {
    return (
        <>
            <section id="featu">

                <div className="container">

                    <p className="featu-txt-one">Features</p>

                    <p className="featu-txt-two text-center">Design that solves problems, one product at a time</p>


                    <div className="featu-all-card">


                        <div className="row">

                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featureone} alt="#featuiconone"/>

                                        <p className="featu-card-one-txt-one">Uses Client First</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>

                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featuretwo} alt="#featuicontwo"/>

                                        <p className="featu-card-one-txt-one">Two Free Revision Round</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>


                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featurethree} alt="#featuiconthree"/>

                                        <p className="featu-card-one-txt-one">Template Customization</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>

                        </div>


                        <div className="row bb">

                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featurefour} alt="#featuiconfour"/>

                                        <p className="featu-card-one-txt-one">24/7 Support</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>

                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featurefive} alt="#featuiconfive"/>

                                        <p className="featu-card-one-txt-one">Quick Delivery</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>


                            <div className="col-lg-4">

                                <div className="featu-card-one">

                                    <img src={Featuresix} alt="#featuiconsix"/>

                                        <p className="featu-card-one-txt-one">Hands-on approach</p>

                                        <p className="featu-card-one-txt-two">Euismod faucibus turpis eu gravida mi. Pellentesque et
                                            velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi.
                                        </p>


                                </div>

                            </div>

                        </div>


                    </div>

                </div>

            </section>
        </>
    )
}

export default Feature