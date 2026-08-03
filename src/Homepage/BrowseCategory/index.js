import React from "react";
import "./style.scss";

function BrowseCategory() {
  return (
    <div id="product-category" className="main-margin2">
      <div className="browse_category_container">
        <h2>MADE IN INDIA</h2>
        <div className="vspacer1" />
        <h4 className="text-normal">
          Innovation with International Reliability
        </h4>

        {/* --- NEW LOGO CAROUSEL SECTION --- */}
        <div className="client-carousel">
          <h5 className="text-normal">Experience What’s Next — Only at the Upcoming N-Labs Event!</h5>

          <div className="carousel-track">
            {/* Replace image urls with real logos */}
            <div className="logo-item">
              <img src="/logos/a1.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a5.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a3.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a4.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a2.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a6.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a7.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a8.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a4.png" alt="brand" />
            </div>
            <div className="logo-item">
              <img src="/logos/a2.png" alt="brand" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrowseCategory;

