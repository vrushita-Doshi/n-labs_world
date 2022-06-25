import "./style.scss";
import imgProduct from "./product.png";
import svgRightArrow from "./right-arrow.svg";

export default function EnjoySound() {
  return (
    <>
      <div className="vspacer4" />

      <div className="enjoy_sound_container main-margin container">
        <div className="fixWithGrid col2">
          <div>
            <h3>ENJOY SOUND TO THE FULLEST</h3>
            <div className="vspacer2" />
            <p>
              People love to be heard, whether they are speaking or playing
              music. At a weekend party, or to celebrate a personal milestone,
              festival time, weddings, corporate events, political rallies, or
              sports events; whether you want to play music for all to swing it,
              or just make announcements, deliver speeches, offer felicitations
              or prayers, you need a superb and professional sound system with
              wireless microphones, best.{" "}
            </p>
            <div className="vspacer3" />
            <a
              target="_blank"
              href="https://drive.google.com/file/d/1ljTdZQnBY7PiBjmuNvDPoCcCrxi9ByzQ/view"
            >
              DOWNLOAD CATALOGUE <img src={svgRightArrow} />
            </a>
          </div>

          <div className="align-right">
            <img src={imgProduct} alt={"n-labs amplifiers"} />
          </div>
        </div>
      </div>
    </>
  );
}
