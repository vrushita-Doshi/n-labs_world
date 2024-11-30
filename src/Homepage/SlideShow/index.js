import { useState, useEffect } from "react";
import { Slide as Slider } from "react-slideshow-image";
import "./style.scss";
import img2 from "../../Media/slider/webp-psd/XT1601.png";
import img3 from "../../Media/slider/webp-psd/QLA.jpg";
import img5 from "../../Media/slider/webp-psd/5.webp";
import img7 from "../../Media/slider/webp-psd/Ca30.png";
import img9 from "../../Media/slider/webp-psd/QX7D.png";
import img29 from "../../Media/slider/webp-psd/2921.png";
import AOS from "aos";
import "aos/dist/aos.css";

function MySlideShow() {
  const [slideImages] = useState([
    {
      url: img3,
      title: "SOON BECOMING INDIA'S BIGGEST PRO AUDIO MANUFACTURER",
      redirect: "/products/line+array",
    },
    {
      url: img29,
      title: "NEXT-GEN TECHNOLOGY",
      redirect: "/products/amplifiers",
    },
    {
      url: img9,
      title: "LATEST TECHNOLOGY NOW AFFORDABLE",
      redirect: "/products/amplifiers",
    },
    {
      url: img5,
      title: "THE SUBWOOFERS, ALMOST UNBREAKABLE",
      redirect: "/products/speakers+and+hfs",
    },
    {
      url: img2,
      title: "DESIGNED AND BUILT FOR INDIAN CONDITIONS",
      redirect: "/products/amplifiers",
    },
    {
      url: img7,
      title: "THE WORK HORSE WHICH NEVER REST",
      redirect: "/products/microphones",
    },

    // {
    //   url: img3,
    //   title: "EXCELLENT PRECISION LASER CUTTING FOR THAT INTERNATIONAL LOOK",
    //   redirect: "/products/cabinets",
    // },
    // {
    //   url: img4,
    //   title: "AUTHENTIC AUDIO TRANSMISSION WITHOUT DISTORTION",
    //   redirect: "",
    // },
  ]);
  const sliderSettings = {
    indicators: true,
    autoplay: true,
    arrows: false,
  };
  useEffect(() => {
    AOS.init({
      duration: 1000, // Set the duration for AOS
      once: true, // Animation only happens once
    });
  }, []);

  return (
    <div className="my-slide-show">
      <Slider {...sliderSettings} className="slider" easing="ease">
        {slideImages.map(({ url, title, redirect }, index) => {
          return (
            <div key={index} className="slider-item" data-aos="zoom-out">
              <img src={url} alt={title} />
              <div
                className="text"
                data-aos="zoom-in"
                data-aos-offset="0"
                data-aos-delay="300"
              >
                <h1 dangerouslySetInnerHTML={{ __html: title }}></h1>
                <div className="vspacer4" />
                <div className="align-center">
                  <a href={redirect}>
                    <h5 className="label-container">
                      CLICK HERE TO KNOW MORE <SvgArrowRight />
                    </h5>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
}

function SvgArrowRight() {
  return (
    <svg
      width={"40px"}
      style={{ marginTop: "-4px" }}
      version="1.0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128.000000 128.000000"
      preserveAspectRatio="xMidYMid meet"
    >
      <g
        transform="translate(0.000000,128.000000) scale(0.100000,-0.100000)"
        fill="#ffffff"
        stroke="none"
      >
        <path
          d="M937 953 c-18 -17 2 -46 115 -160 l122 -123 -576 0 c-499 0 -577 -2
  -588 -15 -10 -12 -10 -18 0 -30 11 -13 89 -15 588 -15 l576 0 -123 -124 c-123
  -125 -142 -157 -96 -164 14 -2 63 41 173 151 83 84 152 160 152 167 0 20 -302
  320 -321 320 -9 0 -19 -3 -22 -7z"
        />
      </g>
    </svg>
  );
}

export default MySlideShow;
