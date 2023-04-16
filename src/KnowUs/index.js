import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import imgAboutUs from "./about-us.jpeg";
import "./style.scss";

function KnowUs() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(4);
    setLoading(false);
  }, []);

  return (
    <div className="know-us-page">
      <Helmet>
        <title>Know Us | N-Labs</title>
        <meta
          name="keywords"
          content="history, know, about, us, our, vision, profile, company, past, hv"
        />
        <meta
          name="description"
          content="Showcase of N-labs history, vision, mission, future goal, and discussing about product range."
        />
      </Helmet>
      <div style={{ position: "relative" }}>
        <img alt={"about us"} src={imgAboutUs} className="banner" />
        <h2 className="makeToCenter">KNOW US</h2>
      </div>

      <div className="container main-margin">
        <p>
          The N Labs is a registered brand of{" "}
          <a target="__blank" href="http://hvmhv.in">
            H V AND COMPANY
          </a>{" "}
          and Launched in 2019. With the presence of nearly three decades in
          India, HVC has a rich legacy of supplying an assortment of varied
          sound equipment. Our wide network of dealers/distributors is present
          across the country to serve the consumers incessantly.
        </p>
        <p>
          N-Labs is a company built on a vision and zeal to design, manufacture,
          and serve new age audio products. Our aim has always been to deliver
          innovative high-quality audio equipment with best in class standards
          in all aspects.
        </p>
        <p>
          From <a href="/products/Microphones">Microphones</a>,&nbsp;
          <a href="/products/Speakers+AND+HFS">Speakers</a>,&nbsp;
          <a href="/products/Amplifiers">Power Amplifiers</a>&nbsp;to&nbsp;
          <a href="/products/Line+array">Line Array Systems</a>,&nbsp;
          <a href="/products/Sub-woofers">Sub-woofers</a>,&nbsp;
          <a href="/products/Cabinets">Cabinets</a>. The N-Labs manufactures
          audio products for varied applications and everything is done
          in-house. This helps us in controlling the whole process and being a
          truly innovative and cost-effective Indian audio systems brand.
        </p>
      </div>

      <div className="container main-margin" style={{ paddingTop: 0 }}>
        <h5 className="fixHeading">OUR VISION</h5>
        <p>
          N-Labs is a new age{" "}
          <a href="https://www.n-labs.co.in/">Professional Audio System</a>{" "}
          manufacturer and a global brand that aims to offer innovative products
          that will be delivered worldwide at the doorstep of our customers
          within the assured time. We are a pioneer in providing personalized
          installation support and OEM manufacturing facility which is
          deliverable worldwide.
        </p>
      </div>
    </div>
  );
}

export default KnowUs;
