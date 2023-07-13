import { useState } from "react";
import { Slide as Slider } from "react-slideshow-image";
import "./style.scss";

import img1 from "../../Media/slider/8.jpg";
import img2 from "../../Media/slider/2.jpg";
import img3 from "../../Media/slider/3.jpg";
import img4 from "../../Media/slider/4.jpg";
import img5 from "../../Media/slider/5.jpg";
import img6 from "../../Media/slider/6.jpg";
import img7 from "../../Media/slider/7.jpg";
import img8 from "../../Media/slider/8.jpg";

function MySlideShow() {
  const [slideImages] = useState([
    {
      url: img1,
      title: "BUILT TO PERFORM AGAINST ALL THE CHALLENGES",
      redirect: "/about",
    },
    {
      url: img7,
      title: "PROUDLY DESIGNED AND BUILT IN INDIA",
      redirect: "/products/amplifiers",
    },
    {
      url: img6,
      title: "YOU SAY AND WE MAKE IT",
      redirect: "/products/amplifiers",
    },
    {
      url: img2,
      title: "CLEAR SOUND ZERO <br /> DISTORTION",
      redirect: "/products/microphones",
    },
    {
      url: img3,
      title: "Whatever is your requirement<br/>we have it",
      redirect: "/products/speakers+and+hfs",
    },
    // {
    //   url: img3,
    //   title: "EXCELLENT PRECISION LASER CUTTING FOR THAT INTERNATIONAL LOOK",
    //   redirect: "/products/cabinets",
    // },
    {
      url: img5,
      title: "EXCELLENT PRECISION LASER CUTTING FOR THAT INTERNATIONAL LOOK",
      redirect: "",
    },
  ]);
  const sliderSettings = {
    indicators: true,
    autoplay: false,
    arrows: false,
  };

  return (
    <div className="my-slide-show">
      <Slider {...sliderSettings} className="slider" easing="ease">
        {slideImages.map(({ url, title, redirect }, index) => {
          return (
            <div key={index} className="slider-item">
              <img src={url} alt={title} />
              <div className="text">
                <h1 dangerouslySetInnerHTML={{ __html: title }}></h1>
                <div className="vspacer4" />
                <div className="align-center">
                  <a href={redirect}>
                    <h5 className="label-container">
                      KNOW MORE <SvgArrowRight />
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
