import "./style.scss";
// import img1 from "./images/1.png";
import img2 from "./images/2.png";
// import img3 from "./images/3.png";
import img4 from "./images/TRX12 Front.png";
import img5 from "./images/5.png";
import img6 from "./images/6.png";
import img7 from "./images/7.png";
import img8 from "./images/XP48.png";

function BrowseCategory() {
  return (
    <div id="product-category" className="main-margin2">
      <div className="browse_category_container">
        <h2>BROWSE CATEGORIES</h2>
        <div className="vspacer1" />
        <h4 className="text-normal">
          Our products satisfies Indian market needs
        </h4>

        <div className="hide-space">
          <div className="vspacer4" />
        </div>

        <div className="fixWithGrid col3">
          <div onClick={() => (window.location = "/products/amplifiers")}>
            <img src={img2} alt={"amplifiers"} />
            <h4>Amplifiers</h4>
          </div>

          {/* <div onClick={() => (window.location = "/products/cabinets")}>
            <img src={img1} alt={"speakers and cabinets"} />
            <h4>
              SPEAKER
              <br />
              CABINETS
            </h4>
          </div> */}

          <div onClick={() => (window.location = "/products/line+array")}>
            <img src={img4} alt={"line array"} />
            <h4>LINE ARRAY</h4>
          </div>

          <div onClick={() => (window.location = "/products/speakers+and+hfs")}>
            <img src={img5} alt={"speakers and high frequency drivers or hf"} />
            <h4>
              SPEAKERS AND
              <br />
              HFS
            </h4>
          </div>

          <div onClick={() => (window.location = "/products/microphones")}>
            <img src={img6} alt={"microphones"} />
            <h4>MICROPHONES</h4>
          </div>

          <div onClick={() => (window.location = "/products/mixers")}>
            <img src={img7} alt={"mixers"} />
            <h4>Mixers </h4>
          </div>

          <div onClick={() => (window.location = "/products/processors")}>
            <img src={img8} alt={"processors"} />
            <h4>Processors </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrowseCategory;
