import { useEffect, useState } from "react";
import { Slide as Slider } from "react-slideshow-image";
import "./style.scss";

function VideoGallery() {
  const [videoList, setVideoList] = useState([]);
  useEffect(() => {
    getDataFromApi();
  }, []);

  const getDataFromApi = async () => {
    let res = await fetch("/database/video_gallery.json", {
      method: "GET",
    });
    let data = await res.json();
    setVideoList(data["data"]);
  };

  const slideCount = window.innerWidth <= 768 ? 1 : 2;

  const properties = {
    duration: 1000,
    slidesToShow: slideCount,
    slidesToScroll: slideCount,
    autoplay: false,
    indicators: true,
    arrows: false,
  };

  return (
    <div className="video_gallery_container main-margin2">
      <div className="container">
        <h2>VIDEO GALLERY</h2>

        <div className="vspacer4" />

        <Slider {...properties}>
          {videoList.map((item, index) => {
            return (
              <div key={"vl_" + index} className="slide-item">
                <iframe
                  alt={"youtube " + item["title"]}
                  width="100%"
                  height="400"
                  src={item["url"]}
                  title={item["title"]}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
}

export default VideoGallery;
