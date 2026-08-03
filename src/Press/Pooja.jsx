import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import image1 from "./pj.png";
import pressBanner from "./PRESS.png"; 
import "./style.scss";

function Pooja() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    
    const timer = setTimeout(() => {
      setData({
        title: "N-Labs Appoints Ms. Pooja Joshi as Head of Marketing",
        date: "November 5, 2025",
        description: `N-Labs is pleased to announce the appointment of Ms. Pooja Joshi as the new Head of Marketing for its Professional Audio and Installation business segments. With over 18 years of diversified experience in Market Research, Strategic Planning, Education Consulting, and Professional Training, Ms. Joshi brings a powerful blend of analytical insight and people-focused leadership to the brand.

Throughout her career, she has successfully led national-scale programs, trained more than 15,000 professionals, and worked closely with institutions, partners, and leadership teams to drive performance and measurable business outcomes. Her background in market analysis and academic strategy enables a deep understanding of evolving customer needs across global markets.

As Head of Marketing, Ms. Joshi will spearhead brand strategy, global communication, market intelligence, and business expansion while supporting N-Labs’ vision of delivering world-class sound solutions built on innovation and engineering.

Her appointment reinforces N-Labs’ commitment to accelerating its global growth journey with strong leadership and enhanced customer engagement, positioning India as a serious player in the global pro-audio landscape.`,
        downloadUrl: "",
        image1,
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
              <img src={data.image1} alt="Press Release Preview 1" />
            </div>
            
            <div className="press-text">
              <div className="description">
                {data.description.split("\n\n").slice(0, 2).map((para, idx) =>
                  para.trim() ? <p key={idx}>{para.trim()}</p> : null
                )}
              </div>
            </div>
          </div>
          
        </div>
      ) : (
        <p>Loading details...</p>
      )}
    </div>
  );
}

export default Pooja;
