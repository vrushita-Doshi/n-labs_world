import { useState, useEffect } from "react";
import { Slide as Slider } from "react-slideshow-image";
import AOS from "aos";
import "./style.scss";
import "aos/dist/aos.css";
import "react-slideshow-image/dist/styles.css";

// Import your images & videos
import v1Desktop from "../../Media/slider/videos/I-S.mp4";
import v1Mobile from "../../Media/slider/webp-psd/DNA.webp";
import v2Desktop from "../../Media/slider/videos/QLA122H1.mp4";
import img2Mobile from "../../Media/slider/webp-psd/iseries.webp";
import v3Desktop from "../../Media/slider/videos/Info1.mp4";
import img3Mobile from "../../Media/slider/webp-psd/QLA122.webp";
import v4Desktop from "../../Media/slider/videos/d2.mp4";
import img4Mobile from "../../Media/slider/webp-psd/LOGO.webp";


function MySlideShow() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect screen size
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [slideItems] = useState([
    {
      type: "video",
      desktop: v1Desktop,
      mobile: v1Mobile,
      title: "&nbsp; &nbsp;<br />&nbsp; &nbsp;<br />",
      redirect: "/products/amplifiers",
    },
    {
      type: "video",
      desktop: v2Desktop,
      mobile: img2Mobile,
      title: "&nbsp; &nbsp;<br />&nbsp; &nbsp;<br />",
      redirect: "/products/cabinets",
    },
    {
      type: "video",
      desktop: v3Desktop,
      mobile: img3Mobile,
      title: "&nbsp; &nbsp;<br />&nbsp; &nbsp;<br />",
      redirect: "/products/amplifiers",
    },
     {
      type: "video",
      desktop: v4Desktop,
      mobile: img4Mobile,
      title: "&nbsp; &nbsp;<br />&nbsp; &nbsp;<br />",
      redirect: "/products/amplifiers",
    },
  ]);

  const sliderSettings = {
    indicators: true,
    autoplay: true,
    arrows: false,
  };

  useEffect(() => {
    AOS.init({
      duration: 500,
      once: true,
    });
  }, []);

  return (
    <div className="my-slide-show" style={{width: '100%', overflow: 'hidden'}}>
      <Slider {...sliderSettings} className="slider" easing="ease" style={{width: '100%'}}>
        {slideItems.map(({ type, desktop, mobile, title, redirect }, index) => (
          <div key={index} className="slider-item" data-aos="zoom-out" style={{width: '100%'}}>
            {type === "image" ? (
              <img src={isMobile ? mobile : desktop} alt="Slide" />
            ) : (
              isMobile ? (
               <img src={mobile} alt="Slide" /> // use image on mobile
  ) : (
              <video
                autoPlay
                muted
                playsInline
                preload="auto"
                className="slider-video"
              >
                <source src={desktop} type="video/mp4" />
                  
              </video>
           )
            )}

            <div className="overlay" />

            <div
              className="text"
              data-aos="zoom-in"
              data-aos-offset="0"
              data-aos-delay="300"
            >
              <h1 dangerouslySetInnerHTML={{ __html: title }}></h1>
              <div className="vspacer4" />
              <div className="align-center">
                <a href={redirect} target="_blank" rel="noopener noreferrer">
                  <h5 className="label-container">
                 
                   &nbsp;   &nbsp;  &nbsp;   &nbsp; &nbsp;  &nbsp;   &nbsp; 
                  &nbsp; &nbsp;  &nbsp;   &nbsp; &nbsp;   &nbsp; &nbsp;  &nbsp;  &nbsp; &nbsp;  &nbsp; &nbsp;  &nbsp;
                    <br/><br/><br/><br/><br/> <br/><br/><br/><br/><br/>  <br/><br/><br/>
                   <br/> &nbsp;  &nbsp; &nbsp;  <SvgArrowRight />
                  </h5>
                </a>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

function SvgArrowRight() {
  return (
    <svg
      width={"30px"}
      style={{ marginLeft: "8px", marginTop: "-4px" }}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        d="M937 953 c-18 -17 2 -46 115 -160 l122 -123 -576 0 c-499 0 -577 -2 -588 -15 -10 -12 -10 -18 0 -30 11 -13 89 -15 588 -15 l576 0 -123 -124 c-123 -125 -142 -157 -96 -164 14 -2 63 41 173 151 83 84 152 160 152 167 0 20 -302 320 -321 320 -9 0 -19 -3 -22 -7z"
        fill="#ffffff"
      />
    </svg>
  );
}

export default MySlideShow;
