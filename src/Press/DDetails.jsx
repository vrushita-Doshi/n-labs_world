import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import image1 from "./3.JPG";
import image2 from "./6.png";
import pressBanner from "./PRESS.png"; 
import "./style.scss";

function DDetails() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    
    const timer = setTimeout(() => {
      setData({
        title: "N-Labs Joins Elite Group of Dante-Certified Manufacturers",
        date: "September 15, 2025",
        description: `N-Labs proudly announces its association with Audinate as a Dante-enabled manufacturer, becoming one of India's first professional audio companies to achieve this prestigious recognition from Audinate. This milestone reinforces N-Labs' commitment to delivering internationally compliant, cutting-edge audio solutions while maintaining its Made-in-India foundation.

Dante technology has become the de facto standard for modern professional audio applications, allowing digital audio transmission across standard IT networks. N-Labs' Dante-certified product portfolio includes the DNA Series networked amplifiers and integrated installation solutions like the “i-series” and “QLA line array”—all engineered and manufactured in India to global standards. These products undergo rigorous testing to meet global specifications while delivering the durability and performance N-Labs is known for.

"This isn't about adding a badge—it's about earning trust through technical validation," says Hemal Bhatt, Director of N-Labs. "Our engineering team worked extensively to ensure our Dante implementation meets the same reliability as any global manufacturer."

This certification enables Indian consultants and integrators to deploy world-class networked audio systems with confidence, backed by local expertise and service. As the professional audio industry increasingly adopts IP-based workflows, N-Labs continues positioning India as a serious player in the global pro audio landscape.`,
        downloadUrl: "/assets/dante/model-xyz.dante",
        image1,
        image2,
      });
      
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [setLoading]);
  
  return (
    <div className="dante-details-page">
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
              <img src={data.image1} alt="Dante Certification Preview 1" />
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
              <img src={data.image2} alt="Dante Certification Preview 2" />
            </div>
          </div>
          
          {/* Download Button */}
         
        </div>
      ) : (
        <p>Loading Dante details...</p>
      )}
    </div>
  );
}

export default DDetails; 
