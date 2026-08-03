import { useEffect, useState } from "react";
import "./style.scss";

function LatestProduct() {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    getDataFromApi();
  }, []);

  const getDataFromApi = async () => {
    let res = await fetch("/database/latest_products.json", {
      method: "GET",
    });
    let data = await res.json();
    setProductList(data.data);
  };

  return (
    <div  className="latest_product_container main-margin ">
      <div className="container">
        <h2>LATEST PRODUCTS</h2>

        {productList.map(({ title, banner, subtitle, link }, index) => {
          let flag = (index + 1) % 2 === 0;

          return (
            <div key={"latest_product_" + index}>
              <div id="caategory" className="vspacer4" />
              <div className="fixWithGrid col2">
                <div>
                  <img alt={title} src={banner} />
                </div>
                <div className={flag ? "order-1 t-center" : "t-center"}>
                  <h1>{title} </h1>
                  <div className="vspacer3" />
                  <h4 className="text-normal">{subtitle}</h4>
                  <div className="vspacer4" />
                  <button onClick={() => (window.location = link)}>
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LatestProduct;
