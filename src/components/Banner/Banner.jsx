import React from 'react'
import banner from "../../assets/banner.png"

const Banner = () => {
    return (
        <>
            <section id="banner">

                <div className="container">

                    <div className="banner-details">

                        <div className="banner-left">
                            <h1>Building stellar websites for early startups</h1>

                            <p className="ban-left-txt-one">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                                tempor incididunt.</p>

                            <div className="ban-left-btm d-flex">
                                <button>View our work</button>

                                <p className="ban-left-btm-txt">View Pricing</p>
                                {/* <i className="fa-solid fa-arrow-right" style="color: #f4f6fc;"></i> */}
                            </div>

                        </div>

                        <div className="banner-right">

                            <img src={banner} alt="#banner"/>

                        </div>

                    </div>

                </div>

            </section>
        </>
    )
}

export default Banner