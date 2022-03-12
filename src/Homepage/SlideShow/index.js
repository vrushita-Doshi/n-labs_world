import { useState } from "react";
import { Slide as Slider } from "react-slideshow-image";
import "./style.scss";

import img1 from "../../Media/slider/1.jpg";
import img2 from "../../Media/slider/2.jpg";
import img3 from "../../Media/slider/3.jpg";
import img4 from "../../Media/slider/4.jpg";
import img5 from "../../Media/slider/5.jpg";

function MySlideShow() {
  const [slideImages, setSlideImage] = useState([
    {
      url: img1,
      title: "Get high fidelity<br />sound and Next generation audio",
      redirect: "/products/amplifiers",
    },
    {
      url: img2,
      title: "CLEAR SOUND ZERO, <br /> DISTORTION",
      redirect: "/products/microphones",
    },
    {
      url: img3,
      title: "Whatever is your requirement<br/>we have it",
      redirect: "/products/speakers+and+hfs",
    },
    {
      url: img4,
      title: "EXCELLENT PRECISION LASER CUTTING FOR THAT INTERNATIONAL LOOK",
      redirect: "/products/cabinets",
    },
    {
      url: img5,
      title: "THE UNIQUE ALL WEATHER CABINETS",
      redirect: "/products/cabinets",
    },
  ]);
  const sliderSettings = {
    indicators: true,
    autoplay: true,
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
                    <h5>
                      KNOW MORE <i className="fa fa-arrow-right" />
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

export default MySlideShow;
