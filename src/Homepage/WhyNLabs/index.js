import "./style.scss";
import svg1 from "./svgs/5.svg";
import svg2 from "./svgs/2.svg";
import svg3 from "./svgs/7.svg";
import svg4 from "./svgs/6.svg";

export default function WhyNLabs() {
  return (
    <>
      <div className="why_nlabs_container main-margin container">
        <h2>WHY N-LABS PRODUCTS?</h2>
        <div className="vspacer1" />
        <h4 className="text-normal">Experience the N-Labs Difference</h4>
        <div className="vspacer4" />

        <div className="fixWithGrid col4 make-top">
          <div>
            <div>
              <img src={svg1} alt={"dedicated team"} />
            </div>
            <div className="vspacer3" />
            <h4>DEDICATED TEAM</h4>
            <p>
              At N-Labs, we have an in-house engineering team and trained
              technicians who help you in implementing, establishing, framework
              structuring, tuning, integrating, testing, and after-sales
              service.
            </p>
          </div>

          <div>
            <div>
              <img src={svg2} alt={"after sales services"} />
            </div>
            <div className="vspacer3" />
            <h4>AFTER SALES SERVICES</h4>
            <p>
              We don’t just sell products; we believe in maintaining a high
              degree of customer satisfaction. We provide post-sales services
              directly to complement your business and help you fulfil your
              vision.
            </p>
          </div>

          <div>
            <div>
              <img src={svg3} alt={"24x7 support"} />
            </div>
            <div className="vspacer3" />
            <h4>24x7 EASY SUPPORT</h4>
            <p>
              With N-Labs, you get access to 24/7 technical support via phone,
              WhatsApp, and Facebook. We have a dedicated team that assists you
              with product queries, installation of PA systems, and
              administration issues.
            </p>
          </div>

          <div>
            <div>
              <img
                className="fix-img"
                alt={"revolutionary products"}
                src={svg4}
              />
            </div>
            <div className="vspacer3" />
            <h4>REVOLUTIONARY PRODUCTS</h4>
            <p>
              Quality and innovation are everything in what we make. Excellence
              in designing portable PA systems and delivering support services
              is a sign of respect for our customers.
            </p>
          </div>
        </div>

        <div className="vspacer4" />

        <button onClick={() => (window.location = "#product-category")}>
          BROWSE PRODUCTS
        </button>
      </div>
    </>
  );
}
