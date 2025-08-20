import React from 'react'
import Blogone from "../../assets/blogone.png"
import Blogtwo from "../../assets/blogtwo.png"
import Blogthree from "../../assets/blogthree.png"

const Blog = () => {
  return (
    <>
    <section id="blog">
        <div className="container">
            <p className="blog-top-txt">Our blog</p>

            <div className="row vv">

                <div className="col-lg-4">

                    <img src={Blogone} alt="blogone"/>

                    <p className="blog-txt-one">19 Jan 2022</p>

                    <p className="blog-txt-two">How one Webflow user grew his single person consultancy from $0-100K in 14
                        months</p>

                    <p className="blog-txt-three">See how pivoting to Webflow changed one person’s sales strategy and
                        allowed him to attract</p>

                    <p className="blog-txt-four">Read More 
                        {/* <i className="fa-solid fa-arrow-right"></i> */}
                        </p>

                </div>

                <div className="col-lg-4">

                    <img src={Blogtwo} alt="blogtwo"/>

                    <p className="blog-txt-one">19 Jan 2022</p>

                    <p className="blog-txt-two">How one Webflow user grew his single person consultancy from $0-100K in 14
                        months</p>

                    <p className="blog-txt-three">See how pivoting to Webflow changed one person’s sales strategy and
                        allowed him to attract</p>

                    <p className="blog-txt-four">Read More 
                        {/* <i className="fa-solid fa-arrow-right"></i> */}
                        </p>

                </div>

                <div className="col-lg-4">

                    <img src={Blogthree} alt="blogthree"/>

                    <p className="blog-txt-one">19 Jan 2022</p>

                    <p className="blog-txt-two">How one Webflow user grew his single person consultancy from $0-100K in 14
                        months</p>

                    <p className="blog-txt-three">See how pivoting to Webflow changed one person’s sales strategy and
                        allowed him to attract</p>

                    <p className="blog-txt-four">Read More 
                        {/* <i className="fa-solid fa-arrow-right"></i> */}
                        </p>

                </div>

            </div>

        </div>

    </section>
    </>
  )
}

export default Blog