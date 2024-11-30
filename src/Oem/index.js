import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import OEM from "./ODM.png";
import "./style.scss";

function KnowUs() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(6);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

  return (
    <div className="Oem-us-page">
      <Helmet>
        <title>OEM | N-Labs</title>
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
        <img alt={"OEM"} src={OEM} className="banner" />
        {/** <h1 className="heading"></h1> IF NEED HEADING RIGHT HERE */}
      </div>

      <div className="container main-margin">
        <p>Welcome to N-LABS,</p>

        <p>
          Where innovation meets craftsmanship in audio manufacturing. With a
          rich heritage in the audio industry, we are dedicated to creating
          state-of-the-art audio solutions that cater to diverse applications.
          Our mission is to elevate sound quality while ensuring every product
          adheres to the highest international standards.
        </p>

        <p>
          We’re thrilled to introduce our OEM & ODM services! This will allows
          us to collaborate closely with your brand to design, develop and
          customised audio products tailored to your unique requirements with
          our state-of-the-art in-house manufacturing facility, which is
          committed to deliver quality product which exceed your expectation.
        </p>

        <p>
          Our fully in-house production process guarantees meticulous quality
          control and cost-effectiveness, making us your trusted partner in
          audio excellence.
        </p>

        <p>
          At N-LABS, we believe in a user-first approach, complemented by
          comprehensive after-sales support that enhances customer satisfaction.
        </p>

        <p>
          Together, let’s redefine the audio landscape and bring your vision to
          life together with N-Labs!
        </p>

        <p>Get in touch with us today..</p>
      </div>
    </div>
  );
}

export default KnowUs;
