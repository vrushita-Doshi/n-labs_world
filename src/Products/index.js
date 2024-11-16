import { Helmet } from "react-helmet";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../AppLayout";
import "./style.scss";

// import imgCabinets from "../Homepage/BrowseCategory/images/1.png";
import imgAmp from "../Homepage/BrowseCategory/images/QA9000.png";
// import imgSubWoofers from "../Homepage/BrowseCategory/images/3.png";
import imgArray from "../Homepage/BrowseCategory/images/QLA122.png";
import imgSpeakers from "../Homepage/BrowseCategory/images/N18XL.png";
import imgMics from "../Homepage/BrowseCategory/images/U1V2.png";
import imgMixer from "../Homepage/BrowseCategory/images/DJ56.png";
import imgProcessors from "../Homepage/BrowseCategory/images/XP48 - RESIZE.png";

// const MySlideShow = lazy(() => import("../Homepage/SlideShow"));

function Product() {
  const navigate = useNavigate();
  const { setLoading, setActiveIndex, setVariant } = useContext(DataContext);
  const url = "/products";
  const [categoryList] = useState([
    { title: "Amplifiers", banner: imgAmp, loc: url + "/amplifiers" },
    { title: "Microphones", banner: imgMics, loc: url + "/microphones" },
    {
      title: "TRANSDUCERS",
      banner: imgSpeakers,
      loc: url + "/speakers+and+hfs",
    },
    { title: "Line array", banner: imgArray, loc: url + "/line+array" },
    // { title: "Cabinets", banner: imgCabinets, loc: url + "/cabinets" },
    // { title: "Woofers", banner: imgSubWoofers, loc: url + "/sub+woofers" },
    {
      title: "Mixer",
      banner: imgMixer,
      loc: url + "/mixers",
    },
    {
      title: "Processors",
      banner: imgProcessors,
      loc: url + "/processors",
    },
  ]);

  useEffect(() => {
    setActiveIndex(1);
    setLoading(false);
    setVariant(true);
  }, [setActiveIndex, setLoading, setVariant]);

  return (
    <>
      {/* <MySlideShow /> */}
      <Helmet>
        <title>Products | N-Labs</title>
        <meta
          name="keywords"
          content="product, category, amplifiers, microphones, speakers and hfs, line array, cabinets, sub, woofers"
        />
        <meta
          name="description"
          content="In the N-Labs we have full range of sound system such as amplifiers, microphones, speakers and hfs, line array, cabinets, sub woofers, etc."
        />
      </Helmet>
      <div className="main-margin product-category-page container">
        <h2>PRODUCT CATEGORIES</h2>
        <div className="vspacer4" />

        <div className="fixWithGrid col2">
          {categoryList.map(({ loc, banner, title }, index) => {
            return (
              <div
                key={"category_links_" + index}
                onClick={() => navigate(loc)}
                className="product-grid-item"
              >
                <div>
                  <img alt={title.toLowerCase()} src={banner} />
                </div>
                <h3>{title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Product;
