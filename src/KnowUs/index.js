import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import imgAboutUs from "./KNOW US.png";
import "./style.scss";

function KnowUs() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(4);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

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
             {/** <h1 className="heading"></h1> IF NEED HEADING RIGHT HERE */}
      </div>

      <div className="container main-margin">
        <p>
          We as “N-LABS” started our journey in 2019 as a part OF H.V. AND
          COMPANY which has the legacy of providing assortment of various A.V.
          equipments with pan india presence of over 3 decades in audio.
        </p>

        <p>
          our vision is to built, design and manufacture the next generation
          audio products aimed to deliver innovative high quality equipments
          which meets international standards, indigenously developed to serve
          new age audio requirements
        </p>

        <p>
          Our main products are
          <a href="/products/amplifiers"> Power Amplifiers</a>&nbsp;,
          <a href="/products/speakers+and+hfs">Speakers</a>,&nbsp;
          <a href="/products/line+array">Line Array Systems</a>,&nbsp;
          <a href="/products/microphones">Microphones</a>,&nbsp;
          <a href="/products/mixers">mixers</a>,&nbsp; audio processors & many
          more... audio products for varied applications and everything is done
          in-house. This helps us in controlling the whole process and being a
          truly innovative and cost-effective Indian audio systems brand.
        </p>

        <p>
          We believe in manufacturing audio products for a variety of
          applications in-house helping us in controlling the whole process with
          continuous improvements.
        </p>

        <p>
          We are Committed in providing comprehensive after sales Service &
          support improving customer experience to the Highest level in the
          industry keeping the “USER FIRST Approach”
        </p>

        <p>
          We are Awarded by Palm Sound & Lights Awards in the Year 2023 in its
          11th Edition as the “Best Indigenous Design and Manufacturer of
          Amplifier Components meeting international Standards and Adequately
          Fulfilling the Demands of Domestic Amplifier Market”
        </p>

        <p>
          After being the most trusted brand for audio products in India with
          Maximum Market Share, now we are up with the consumer range of
          products which will Elevates the standard of Life-Style one Step Ahead
          with our New Venture, “NBUZZ” a Subsidiary of N-Labs !!
        </p>

        <p>
          Don't Forget to Check out our Consumer Range of Products at our
          Website :-{" "}
          <a target="__blank" href="https://nbuzzavl.com/">
            nbuzzavl
          </a>
        </p>
      </div>
    </div>
  );
}

export default KnowUs;
