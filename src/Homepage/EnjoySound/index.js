import "./style.scss";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import imgMain from "./DNA.png";
import imgOverlay from "./QLA122.png";

export default function EnjoySound() {
  return (
    <>
      <div className="vspacer4" />

      <div className="enjoy_sound_container main-margin container">
        <div className="fixWithGrid col2">
          <div className="order-2 text-content">
            <h3>ENJOY SOUND TO THE FULLEST</h3>
            <div className="vspacer2" />
            <p>
              People love to be heard, whether they are speaking or playing music.
              From auditoriums and houses of worship to stadiums, corporate spaces,
              and public venues, every installation demands clear, reliable, and
              powerful sound that brings every moment to life.
            </p>
            <p style={{ fontWeight: "bold", fontSize: 18 }}>
              All of our major amplifiers are proudly designed and built in INDIA
              for the global market, fulfilling international demands and complying
              with global standards.
            </p>
            <div className="vspacer3" />
          </div>

          <div className="image-showcase order-1">
            <img src={imgMain} alt="Main Amplifier" className="main-img" />
        
          </div>
        </div>
      </div>
    </>
  );
}
