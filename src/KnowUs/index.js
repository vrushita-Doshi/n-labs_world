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
        We as N-LABS started our journey at 2019 as a part OF {" "}
          <a target="__blank" href="http://hvmhv.in">
          H.V. AND COMPANY
          </a>{" "}
          which has the legacy of providing assortment of various A.V. equipments with pan india presence of over 3 decades in audio.
        </p>

        <p>
        our vision is to built, design and manufacture the next generation audio products aimed to deliver innovative high quality equipments which meets international standards, indigenously developed to serve new age audio requirements 
        </p>

        <p>
         Our main products are 
          <a href="/products/Amplifiers">Power Amplifiers</a>&nbsp;,
          <a href="/products/speakers+and+hfs">Speakers</a>,&nbsp;
          <a href="/products/line+array">Line Array Systems</a>,&nbsp;
         <a href="/products/microphones">Microphones</a>,&nbsp;
         <a href="/products/mixers">mixers</a>,&nbsp;
          audio processors & many more...
         
          audio products for varied applications and everything is done
          in-house. This helps us in controlling the whole process and being a
          truly innovative and cost-effective Indian audio systems brand.
        </p>

        <p>
        We believe in manufacturing audio products for variety of applications in-house helping us in controlling the whole process  with continuous improvements.
        </p>

        <p>
        We believe in providing comprehensive after sales support improving customer experience to the next level.
        </p>

        <p>
          After been the most trusted brand for audio products in india, now we are soon coming up with the consumer range of products which will a
        </p>

        <p>
          Elevate the  standard of audio experience to the next level
        </p>

      </div>

    </div>
  );
}

export default KnowUs;
