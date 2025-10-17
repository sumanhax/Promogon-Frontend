// import React from "react"; // not needed for React 17+

export default function CustomHero() {
    return (
      <section className="py-lg-16 py-8 mt-200px">
        {/* container */}
        <div className="container">
          {/* row */}
          <div className="row align-items-center">
            {/* col */}
            <div className="col-lg-6 mb-6 mb-lg-0">
              <div>
                {/* heading */}
                <h5 className="text-dark mb-4">
                  <i className="fe fe-check icon-xxs icon-shape bg-light-success text-success rounded-circle me-2" />
                  Most trusted education platform
                </h5>
                {/* heading */}
                <h1 className="display-3 fw-bold mb-3">
                  Grow your skills and advance career
                </h1>
                {/* para */}
                <p className="pe-lg-10 mb-5">
                  Start, switch, or advance your career with more than 5,000
                  courses, Professional Certificates, and degrees from world-class
                  universities and companies.
                </p>
                {/* btns */}
                <a href="#" className="btn btn-primary">
                  Join Free Now
                </a>
                <a
                  href="https://www.youtube.com/watch?v=JRzWRZahOVU"
                  className="glightbox fs-4 text-inherit ms-3"
                >
                  <img
                    src="https://geeksui.codescandy.com/geeks/assets/images/svg/play-btn.svg"
                    alt="Play demo"
                    className="me-2"
                  />
                  Watch Demo
                </a>
              </div>
            </div>
  
            {/* col */}
            <div className="col-lg-6 d-flex justify-content-center">
              {/* images */}
              <div className="position-relative">
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/bg-thumb.svg"
                  alt="Background thumb"
                  className=""
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/girl-image.png"
                  alt="Student"
                  className="position-absolute end-0 bottom-0"
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/frame-1.svg"
                  alt="Frame 1"
                  className="position-absolute top-0 ms-lg-n10 ms-n19"
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/frame-2.svg"
                  alt="Frame 2"
                  className="position-absolute bottom-0 start-0 ms-lg-n14 ms-n6 mb-n7"
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/target.svg"
                  alt="Target"
                  className="position-absolute bottom-0 mb-8 ms-n10 ms-lg-n1"
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/sound.svg"
                  alt="Sound"
                  className="position-absolute top-0 start-0 mt-18 ms-lg-n19 ms-n8"
                />
                <img
                  src="https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/trophy.svg"
                  alt="Trophy"
                  className="position-absolute top-0 start-0 ms-lg-n14 ms-n5"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  