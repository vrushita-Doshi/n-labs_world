import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import iconDownload from "../Downloads/download.svg";
import about from "./PRESS.png";
import "./style.scss";

function Presss() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);
  const SOPLinksPrefix = "/database/SOPS/";

  const SopLinks = [
    {
      title: "01-08-2024 - ENGLISH ",
      fileName: "NOTICE IPR.pdf",
    },
  ];

  useEffect(() => {
    setVariant(true);
    setActiveIndex(5);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]); // Include dependencies here

  return (
    <div className="press-page">
      <Helmet>
        <title>Press  | N-Labs</title>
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
        <img alt={"press"} src={about} className="banner" />
            {/** <h1 className="heading"></h1> IF NEED HEADING RIGHT HERE */}

      </div>

      <div className="container main-margin">
        <div className="sopLinks">
          <h5 className="fixHeading">PUBLIC NOTICE</h5>
          <br />

          {SopLinks.map(({ fileName, title }, index) => (
            <div className="aDiv" key={index}>
              <img src={iconDownload} alt={"download"} />
              &nbsp;&nbsp;
              <a
                style={{ fontSize: "var(--fsize6)" }}
                target="_blank"
                rel="noreferrer"
                href={SOPLinksPrefix + fileName}
              >
                {title}
              </a>
            </div>
          ))}
        </div>

        <br />

        <hr />
        <br />

        <div className="fixWithGrid col2">
          <div>
            <h5 className="fixHeading">PRESS RELEASE</h5>
          </div>
        </div>
        <br />
        <div className="fixWithGrid col2">
          <div>
            <div style={{ fontSize: "var(--fsize6)" }}>OTHER INFORMATION</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Presss;
