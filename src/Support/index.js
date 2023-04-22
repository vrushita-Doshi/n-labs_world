import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import imgAboutUs from "./about-us.jpeg";

import "./style.scss";

function Supports() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(3);
    setLoading(false);
  }, []);

  return (
    <div className="support-page">
      <Helmet>
        <title>Support | N-Labs</title>
        <meta
          name="keywords"
          content="history, hemona, company, support, address, headquarter, sub, main, branch, office, n labs, mobile, number"
        />
        <meta
          name="description"
          content="All the information you need for getting support from our company"
        />
      </Helmet>
      <div style={{ position: "relative" }}>
        <img alt={"support"} src={imgAboutUs} className="banner" />
        <h3 className="makeToCenter">After Sales Service &amp; Support</h3>
      </div>

      <div className="container main-margin">
        <p>
          Please send all the modules for replacement only to the headquarters.
          It is mandatory to send parcels that come from outside of Gujarat
          state to our sub-branch!
        </p>
        <p>
          Please send all parcels on a paid basis, and modules will not be
          accepted at the sub-branch but will only be accepted at headquarter.
          Parcels that are sent to a sub-branch must be booked at the CTM,
          Vatva, or Narol branch only.
        </p>
        <p>
          Please don’t put any numbers other than those mentioned below in the
          address for the parcel or bus drivers. Once you've shipped the
          product, please notify us at the numbers listed below. You can also
          contact us for help at the below numbers!
        </p>
        <br />
        <h5 className="fixHeading">24 X 7 Support Team</h5>
        <p>
          +91-87802 30960 (11 a.m. to 6 p.m.) <br />
          +91-87809 00547 (6 p.m. to 3 a.m.)
        </p>

        <hr />
        <br />
        <h5 className="fixHeading">Addresses</h5>

        <div className="fixWithGrid col2">
          <div>
            <p>
              <b>N-Labs Headquarter and Factory</b>
              <br />
              HEMONA ELECTROACOUSTICS PVT LTD
              <br />
              RS 561 P1, Plot No. 4<br />
              Talgajarda Mahuva Highway,
              <br />
              Mahuva (364290)
              <br />
              <br />
              Mr. Vivek R.
              <br />
              Mo. 9687324462 <br />
              Delivery Time: 11 a.m. to 5 p.m.
              <br />
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34371.52431332404!2d71.74392560345585!3d21.130999361512295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be225158eb4e409%3A0x74a0793f5769b005!2sN-Labs%20INDIA%20LTD!5e0!3m2!1sen!2sin!4v1681645415762!5m2!1sen!2sin"
              }
              style={{ border: 0 }}
              width={"100%"}
              height={250}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <br />
        <div className="fixWithGrid col2">
          <div>
            <p>
              <b>Sub Branch</b>
              <br />
              HEMONA ELECTROACOUSTICS PVT LTD
              <br />
              Shed No. 77,
              <br />
              Raghuveer Industrial Estate,
              <br />
              Phase 3, VATVA GIDC,
              <br />
              Ahemdabad (382440)
              <br />
              <br />
              Mr. Jigar J.
              <br />
              Mo. 7575803454
              <br />
              Delivery Time: 12 p.m. to 4 p.m.  
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17320.183179714335!2d72.61598051183488!3d22.961767468105553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8937bbb7f401%3A0x986fdd37f21e4722!2sN-Labs%20INDIA%20SERVICE%20CENTER!5e0!3m2!1sen!2sin!4v1681645475736!5m2!1sen!2sin"
              }
              style={{ border: 0 }}
              width={"100%"}
              height={250}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Supports;
