import { Helmet } from "react-helmet";
import { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import imgDownloads from "./download_img.jpeg";
import svgDownloads from "./download.svg";
import "./style.scss";

function DownloadsPage() {
  const { setLoading, setVariant, setActiveIndex } = useContext(DataContext);
  const [downloadList, setDownloadList] = useState(null);

  useEffect(() => {
    const getDataFromApi = async () => {
      let res = await fetch("/database/downloads.json", {
        method: "GET",
      });
      let data = await res.json();
      setDownloadList(data["data"]);
      setLoading(false);
      setVariant(true);
      setActiveIndex(2);
    };
    getDataFromApi();
  }, [setLoading, setVariant, setActiveIndex]);
  if (downloadList == null) return null;

  return (
    <div className="page-downloads">
      <Helmet>
        <title>Downloads | N-Labs</title>
        <meta
          name="keywords"
          content="downloads, product brochure, catalogues, links"
        />
        <meta
          name="description"
          content="Download links of product brochures and resources."
        />
      </Helmet>
      <div style={{ position: "relative" }}>
        <img alt={"downloads"} className="banner" src={imgDownloads} />
        {/** <h1 className="heading"></h1> IF NEED HEADING RIGHT HERE */}
      </div>

      <div className="container main-margin2">
        <div className="vspacer2" />
        <div className="list">
          {downloadList.map(({ url, title }, index) => {
            return (
              <div key={"download_link_" + index}>
                <a target="__blank" href={url}>
                  <img src={svgDownloads} alt={"download"} />
                  &nbsp;&nbsp;{title}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DownloadsPage;
