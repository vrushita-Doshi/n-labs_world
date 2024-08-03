import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import iconDownload from "../Downloads/download.svg";
import about from "./about.jpeg";

import "./style.scss";

function Presss() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);
  const SOPLinksPrefix = "/database/SOPS/";

  const SopLinks = [
    {
      title: "01-08-2024 - ENGLISH ",
      fileName: "NOTICE IPR.pdf",
    }
  ];

  useEffect(() => {
    setVariant(true);
    setActiveIndex(5);
    setLoading(false);
  }, []);

  return (
    <div className="press-page">
      <Helmet>
        <title>Press | N-Labs</title>

      </Helmet>
      <div style={{ position: "relative" }}>
        <img alt={"press"} src={about} className="banner" />
        <h3 className="makeToCenter">PRESS RELEASE</h3>
      </div>

      <div className="container main-margin">
        <div className="sopLinks">

          <h5 className="fixHeading">
            PUBLIC NOTICE
          </h5>
          <br />

          {SopLinks.map(({ fileName, title }, index) => {
            return (
              <>
                <div class="aDiv">
                  <img src={iconDownload} />
                  &nbsp;&nbsp;
                  <a style={{ fontSize: 'var(--fsize6)' }} target="_blank" href={SOPLinksPrefix + fileName}>
                    {title}
                  </a>
                </div>
              </>
            );
          })}
        </div>

        <br />




        <hr />
        <br />


        <div className="fixWithGrid col2">

          <div>
            <h5 className="fixHeading">
              PRESS RELEASE
            </h5>
          </div>
        </div>
        <br />
        <div className="fixWithGrid col2">

          <div>
            <div style={{ fontSize: 'var(--fsize6)' }}>
              OTHER INFORMATION
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Presss;
