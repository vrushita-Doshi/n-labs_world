import "./style.scss";

// Importing images (you can use real paths based on your project setup)
import img1 from "./images/iseries.png";
import img2 from "./images/DNA.png";
import img3 from "./images/QSM.png";
import img4 from "./images/Q.png";

const products = [
  { title: "INSTALL", image: img1, link: "https://www.n-labs.in/products/cabinets" },
  { title: "PRO AUDIO", image: img2, link: "https://www.n-labs.in/products/amplifiers" },
  { title: "LIVE", image: img3, link: "https://www.n-labs.in/products" },
  { title: "CINEMA", image: img4, link: "https://www.n-labs.in/products/amplifiers" },
];

export default function ProductsSection() {
  return (
    <section className="products-section container main-margin">
      <div className="products-intro">
        <h4>Experience the N-Labs Difference</h4>
        <p>
          Sound engineered not just to be heard, but to be felt. Our journey
          creating impact through innovation.
        </p>
        <p>3 Decades of Expertise</p>

        <h2 className="products-heading">PRODUCTS</h2>
        <div className="heading-underline" />
      </div>

      <div className="product-card-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              <img src={item.image} alt={item.title} />
            </a>
            <div className="product-label">
              <span>{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
