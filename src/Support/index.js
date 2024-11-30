import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import iconDownload from "../Downloads/download.svg";
import imgAboutUs from "./SUPPORT.png";

import "./style.scss";

function Supports() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);
  const SOPLinksPrefix = "/database/SOPS/";

  const SopLinks = [
    {
      title: "SOP FOR AMPLIFIERS SERVICE OUTSIDE GUJARAT - HINDI",
      fileName: "HINDI SOP AMP.pdf",
    },
    {
      title: "SOP FOR MODULE REPLACEMENT OUTSIDE GUJARAT - HINDI",
      fileName: "HINDI SOP MODULE.pdf",
    },
    {
      title: "SOP FOR AMPLIFIERS SERVICE OUTSIDE GUJARAT - ENGLISH",
      fileName: "SOP AMPS ROI.pdf",
    },
    {
      title: "SOP FOR AFTER SALES & SERVICE IN GUJARAT - ENGLISH",
      fileName: "SOP GUJARAT.pdf",
    },
    {
      title: "SOP FOR AFTER SALES & SERVICE IN GUJARAT - GUJARATI",
      fileName: "SOP GUJARATI.pdf",
    },
    {
      title: "SOP FOR MODULE REPLACEMENT OUTSIDE GUJARAT - ENGLISH",
      fileName: "SOP MODULE ROI.pdf",
    },
  ];

  useEffect(() => {
    setVariant(true);
    setActiveIndex(3);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

  return (
    <div className="support-page">
      <Helmet>
        <title>Support | N-Labs</title>
        <meta
          name="keywords"
          content="history, hemona, company, support, address, headquarter, ratan, tata, sub, main, branch, office, n labs, mobile, number"
        />
        <meta
          name="description"
          content="All the information you need for getting support from our company"
        />
      </Helmet>
      <div style={{ position: "relative" }}>
        <img
          src={imgAboutUs}
          alt={"AFTER SALES SERVICE SUPPORTS"}
          className="banner"
        />
        {/** <h1 className="heading"></h1> IF NEED HEADING RIGHT HERE */}
      </div>

      <div className="container main-margin">
        <div className="sopLinks">
          <h5 className="fixHeading">Some key Facts:</h5>
          <p>
            {" "}
            Total number of claims settled from<b> 1st DEC 2023</b> to
            <b> 26th NOV 2024</b> - <b> 1873 </b>
          </p>
          <p>
            CLAIM SETTLEMENT RATIO - UNDER WARRANTY- <b>0.996% </b>
            <br />
            SEPT 2019 TO JUNE 2023 - <b> 99.45% </b>
            <br />
            JUNE 2023 TO NOV 2024 - <b> 99.90% </b>
            <br />
            This means out of 1000 claims made 996 were settled under warranty.
            <br />
          </p>
          <p>
            CLAIM SETTLEMENT RATIO - AFTER WARRANTY
            <br />
            SEPT 2022 TO NOV 2024 DONE FREE - <b> 99% </b>
            <br />
            SEPT 2022 TO NOV 2024 DONE CHARGEABLE - <b> 1% </b>
            <br />
            This means out of 1000 claims made 990 were settled FREE after
            warranty.
            <br />
          </p>
          <p>
            AVERAGE RATIO OF AMPLIFIER FAILURE
            <br />
            SEPT 2019 TO JUNE 2023 - <b> 0.15% </b>
            <br />
            JUNE 2023 TO NOV 2024 - <b> 0.01% </b>
            <br />
            This means out of 1000 amplifiers sold by us only 1 fails.
            <br />
          </p>
          <br />
          <h5 className="fixHeading">
            To send amplifiers for service purposes, please follow the below
            guidelines only:
          </h5>
          <br />
          {SopLinks.map(({ fileName, title }, index) => {
            return (
              <>
                <div class="aDiv">
                  <img src={iconDownload} alt={"download"} />
                  &nbsp;&nbsp;
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={SOPLinksPrefix + fileName}
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(
                        SOPLinksPrefix + fileName,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                  >
                    {title}
                  </a>
                </div>
              </>
            );
          })}
        </div>

        <br />

        <h5 className="fixHeading">Support Team [ Whatsapp Only ] </h5>
        <p>+91-94097 67676</p>

        <hr />
        <br />
        <h5 className="fixHeading">Address</h5>

        <div className="fixWithGrid col2">
          <div>
            <p>
              <b>N-Labs Headquarter</b>
              <br />
              HEMONA ELECTROACOUSTICS PVT LTD
              <br />
              RS 561 P1, Plot No. 4<br />
              Talgajarda Mahuva Highway,
              <br />
              Mahuva (364290)
              <br />
              <br />
              Mr. BHAVIK BHATT
              <br />
              Mo. 9638701801 <br />
              Delivery Time: 11 a.m. to 5 p.m.
              <br />
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34371.52431332404!2d71.74392560345585!3d21.130999361512295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be225158eb4e409%3A0x74a0793f5769b005!2sN-Labs%20INDIA%20LTD!5e0!3m2!1sen!2sin!4v1681645415762!5m2!1sen!2sin"
              }
              title="HEMONA ELECTROACOUSTICS PVT LTD"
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
              <b>Subsidiary</b>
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
              title="HEMONA PVT LTD"
              style={{ border: 0 }}
              width={"100%"}
              height={250}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <hr />
        <br />
        <h5 className="fixHeading">Service Center</h5>

        <div className="fixWithGrid col2">
          <div>
            <p>
              <b>N-Labs Service Center chhattisgarh</b>
              <br />
              NEARBY SUMEET BAZAR MAIN ROAD,
              <br />
              BIRGAON, RAIPUR CG
              <br />
              <br />
              Mr. Dushyant
              <br />
              Mo. 9806685083 <br />
              Additional charges: Rs.590 claim fee to be paid to the service
              center directly per Amplifier
              <br />
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14867.041152148691!2d81.62274968016357!3d21.32048624724998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28e73a772f98cd%3A0x7ca59789f514cc3e!2sDJ%20Dushyant%20ALL%20TYPE%20SOUND!5e0!3m2!1sen!2sin!4v1725274873707!5m2!1sen!2sin"
              }
              title="N-Labs Service Center chhattisgarh"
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
              <b>N-Labs Service Center Madhya Pradesh</b>
              <br />
              ANNU REPAIRING CENTRE
              <br />
              27,Bansal Chemer 2nd Floor <br />
              MAHARANI ROAD, INDORE
              <br />
              Madhya Pradesh (452001)
              <br />
              <br />
              Mo. 7314989950 <br />
              Additional charges: Rs.590 claim fee to be paid to the service
              center directly per Amplifier
              <br />
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.293164548593!2d75.86296257704367!3d22.717342379388928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd11e6797129%3A0xd72cfd0b85c21bdb!2sMaharani%20Rd%2C%20Indore%2C%20Madhya%20Pradesh%20452007!5e0!3m2!1sen!2sin!4v1725276342654!5m2!1sen!2sin"
              }
              title="N-Labs Service Center Madhya Pradesh"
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
              <b>N-Labs Service Center Hyderabad</b>
              <br />
              SONIC PRO AUDIO AND LIGHTING <br />
              4-2-308 & 309, Sultan Bazar Rd, <br />
              opp. Balaji Tiffins, Rajamohallah, <br />
              Sultan Bazar, Koti, Hyderabad, <br />
              Telangana (500095)
              <br />
              nlabscare@gmail.com
              <br />
              <br />
              Mo. 9701789789 <br />
              Additional charges: Rs.590 claim fee to be paid to the service
              center directly per Amplifier
              <br />
            </p>
          </div>
          <div>
            <iframe
              src={
                "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.4830821310607!2d78.48347587668503!3d17.388589383498818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9988da005ff9%3A0xa7a9f3b54c39b65a!2sSONIC%20PRO%20AUDIO%20AND%20LIGHTING!5e0!3m2!1sen!2sin!4v1726137339827!5m2!1sen!2sin"
              }
              title="N-Labs Service Center Madhya Pradesh"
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
      </div>
    </div>
  );
}

export default Supports;
