import { Helmet } from "react-helmet";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../AppLayout";
import "./style.scss";
import imgAmp from "../Homepage/BrowseCategory/images/DNA12.png";
import imgArray from "../Homepage/BrowseCategory/images/i8.png";
import imgProcessors from "../Homepage/BrowseCategory/images/XP48.png";

function Product() {
  const navigate = useNavigate();
  const { setLoading, setActiveIndex, setVariant } = useContext(DataContext);
  const url = "/products";

  const [categoryList] = useState([
    { title: "Amplifiers", banner: imgAmp,        loc: url + "/amplifiers" },
    { title: "Cabinets",   banner: imgArray,       loc: url + "/cabinets"   },
    { title: "Processors", banner: imgProcessors,  loc: url + "/processors" },
  ]);

  useEffect(() => {
    setActiveIndex(1);
    setLoading(false);
    setVariant(true);
  }, [setActiveIndex, setLoading, setVariant]);

  return (
    <div className="product-category-page">
      <Helmet>
        <title>Products | N-Labs</title>
        <meta
          name="keywords"
          content="product, category, amplifiers, microphones, speakers, line array, cabinets, sub woofers"
        />
        <meta
          name="description"
          content="N-Labs full range of sound systems: amplifiers, line array, cabinets, processors and more."
        />
      </Helmet>

      {/* ── Page Header ── */}
      <div className="product-page-header container">
        <span className="section-label">Our Range</span>
        <h2 className="product-page-title">Product Categories</h2>
        <p className="product-page-sub">
          Engineered in India. Built for the world.
        </p>
      </div>

      {/* ── Category Grid ── */}
      <div className="container product-grid">
        {categoryList.map(({ loc, banner, title }, index) => (
          <div
            key={"category_" + index}
            className="product-grid-item"
            onClick={() => navigate(loc)}
          >
            <div className="product-grid-item__image-wrap">
              <img alt={title.toLowerCase()} src={banner} />
            </div>
            <h3 className="product-grid-item__title">{title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Product;