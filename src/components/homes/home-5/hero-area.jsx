import LineShapTwo from '@/svg/line-shap-2';
import { gsap } from 'gsap';
import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect } from 'react';

// shape images (already in your project)
const shape_1 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/girl-image.png";
const shape_2 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/hero-circle-5-2.png";
const shape_3 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/hero-circle-5-3.png";
const shape_4 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/women-hero.webp";
const shape_5 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/home-shape-1-1.png";
const shape_6 = "https://geeksui.codescandy.com/geeks/assets/images/background/acedamy-img/home-shape-1-2.png";

const PlayIcon = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="9" stroke="currentColor" />
    <path d="M8 6.5L14 10L8 13.5V6.5Z" fill="currentColor" />
  </svg>
);

const HeroArea = () => {
  useEffect(() => {
    let tl = gsap.timeline({ default: { ease: "SlowMo.easeOut" } });
    tl.to(".hero-text-anim-2 i.child-2", {
      y: "0px",
      duration: 0.9,
      opacity: 1,
      stagger: 0.3,
      delay: 0.3
    });
  }, []);

  return (
    <section className="tp-hero-area tp-hero-five__ptb-5 bg-white fix py-lg-16 py-8 p-relative">
      <div className="container">
        <div className="row align-items-center">
          {/* LEFT: Text content */}
          <div className="col-lg-6 mb-6 mb-lg-0 order-2 order-lg-1">
            <div className="tp-hero-five-section-wrap">
              {/* small heading w/ icon (Bootstrap-like) */}
              <h5 className="text-dark mb-4 d-flex align-items-center">
                <span className="icon-xxs d-inline-flex align-items-center justify-content-center rounded-circle me-2 bg-light-success text-success"
                      style={{ width: 28, height: 28 }}>
                  <i className="fe fe-check" aria-hidden="true" />
                </span>
                Most trusted education platform
              </h5>

              {/* Main heading (kept GSAP span structure) */}
              <div className="tp-hero-five-section-box z-index">
                <h1 className="display-3 fw-bold mb-3 tp-hero-title-5 hero-text-anim-2">
                  <i><i className="child-2">Grow your skills</i></i><br />
                  <i>
                    <i className="child-2">
                      and <span className="child-1 p-relative">advance career <LineShapTwo /></span>
                    </i>
                  </i>
                </h1>
                <p className="pe-lg-10 mb-5 wow tpfadeUp" data-wow-duration=".9s" data-wow-delay=".5s">
                  Start, switch, or advance your career with more than 5,000 courses, Professional Certificates,
                  and degrees from world-class universities and companies.
                </p>
              </div>

              {/* CTAs */}
              <div className="tp-hero-five-btn-box d-flex align-items-center wow tpfadeUp" data-wow-duration=".9s" data-wow-delay=".7s">
                <Link href="/" className="btn btn-primary me-3">
                  Join Free Now
                </Link>

                {/* Watch demo link (glightbox-compatible anchor) */}
                <a
                  href="https://www.youtube.com/watch?v=JRzWRZahOVU"
                  className="glightbox fs-5 text-inherit d-inline-flex align-items-center"
                >
                  <PlayIcon className="me-2" />
                  Watch Demo
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Layered images */}
          <div className="col-lg-6 d-flex justify-content-center order-1 order-lg-2">
            <div className="position-relative tp-hero-five-2-thumb-main">
              {/* background thumb (use one of your circles as base) */}
              <div className="position-relative">
                <Image src={shape_1} alt="bg thumb" className="img-fluid" />
              </div>

              {/* main hero figure */}
              <Image
                src={shape_4}
                alt="hero"
                width={700}
                className="position-absolute end-0 bottom-0 tp-hero-five-2-thumb-inner"
                priority
              />

              {/* decorative frames/shapes */}
              <Image
                src={shape_2}
                alt="decor frame 1"
                className="position-absolute top-0 ms-lg-n10 ms-n9 d-none d-sm-block"
              />
              <Image
                src={shape_3}
                alt="decor frame 2"
                className="position-absolute bottom-0 start-0 ms-lg-n14 ms-n6 mb-n7 d-none d-sm-block"
              />
              <Image
                src={shape_5}
                alt="target"
                className="position-absolute bottom-0 mb-4 ms-n10 ms-lg-n1 d-none d-md-block"
              />
              <Image
                src={shape_6}
                alt="sound"
                className="position-absolute top-0 start-0 mt-5 ms-lg-n19 ms-n8 d-none d-md-block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroArea;
