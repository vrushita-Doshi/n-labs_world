import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import image1 from "./1.jpeg";
import image2 from "./2.jpeg";
import pressBanner from "./PRESS.png"; // Import your press banner
import "./style.scss";

function GLLDetails() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    
    const timer = setTimeout(() => {
      setData({
        title: "N-Labs Becomes First Indian Manufacturer to Offer 100% Authentic GLL & EASE Software Integration",
        date: "October 2, 2025",
        description: `N-Labs proudly marks a historic milestone by becoming the first Indian company to offer 100% authentic GLL (Generic Loudspeaker Library) data and full support for AFMG's EASE (Enhanced Acoustic Simulator for Engineers) software. This achievement underscores N-Labs' continued commitment to delivering world-class audio solutions while setting new industry benchmarks for innovation, transparency, and technical excellence.

GLL files are standardized data containers that include a loudspeaker's polar response, frequency behavior, and phase characteristics, enabling accurate acoustic simulations in EASE and related software. By delivering fully verified and AFMG-approved GLL files, N-Labs now enables system integrators, consultants, and acoustic designers to model venues with precise loudspeaker behavior—critical for achieving predictable and optimized system performance.

This pioneering move not only elevates N-Labs' product offerings but also represents a significant step toward global standard compliance in the Indian professional audio industry. Customers can now access validated simulation data for all flagship N-Labs loudspeakers, ensuring seamless integration with EASE software for acoustic planning.

"Offering authentic GLL data isn't just about simulation—it's about engineering accountability," says Hemal Bhatt, Director of N-Labs. "We've aligned our products with global best practices to give Indian and international consultants a reliable design workflow."

As N-Labs continues to expand across domestic and international markets, its systems—now fully compatible with AFMG's EASE ecosystem—are helping place India on the global map for acoustically accurate loudspeaker design.

This milestone further supports N-Labs' mission to combine Made in India innovation with international-grade precision and performance.`,
        downloadUrl: "/assets/gll/model-xyz.gll",
        image1,
        image2,
      });
      
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [setLoading]);
  
  return (
    <div className="gll-details-page">
      {/* Banner Section */}
      <div style={{ position: "relative" }}>
        <img alt="press release" src={pressBanner} className="banner" />
      </div>
      
      {data ? (
        <div className="container main-margin">
          <h1 className="press-title">{data.title}</h1>
          <p className="date"><strong>Date:</strong> {data.date}</p>
          
          {/* First Row: Image Left, Text Right */}
          <div className="fixWithGrid col2">
            <div className="press-image">
              <img src={data.image1} alt="GLL Integration Preview 1" />
            </div>
            
            <div className="press-text">
              <div className="description">
                {data.description.split("\n\n").slice(0, 3).map((para, idx) =>
                  para.trim() ? <p key={idx}>{para.trim()}</p> : null
                )}
              </div>
            </div>
          </div>
          
          {/* Second Row: Text Left, Image Right */}
          <div className="fixWithGrid col2">
            <div className="press-text">
              <div className="description">
                {data.description.split("\n\n").slice(3).map((para, idx) =>
                  para.trim() ? <p key={idx}>{para.trim()}</p> : null
                )}
              </div>
            </div>
            
            <div className="press-image">
              <img src={data.image2} alt="GLL Integration Preview 2" />
            </div>
          </div>
          
          {/* Download Button */}
       
        </div>
      ) : (
        <p>Loading GLL details...</p>
      )}
    </div>
  );
}

export default GLLDetails;