import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import pressBanner from "./PRESS.png";
import image1 from "./ql210.png"; // replace with your real image
import "./style.scss";

function QLDetails() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setData({
        title: "N-Labs Launches the New QL210 Passive Line Array",
        date: "November 15, 2025",
        description: `N-Labs proudly unveils the new QL210 Passive Line Array Speaker Cabinet – designed and manufactured in India for world markets. Engineered with precision, the QL210 is built using dual 10-inch neodymium LF drivers paired with a 4-inch titanium HF driver featuring a 2-inch throat, delivering powerful output with incredible accuracy and detail.

The cabinet is crafted entirely from Russian Birch plywood offering superior strength, acoustic stability, and reliability. Fully water and fire resistant, the design is engineered for durability in the most demanding real-world environments. Despite its rugged build, the QL210 weighs just 28 kg, making it a highly portable yet uncompromisingly powerful system.

This model marks a significant milestone for N-Labs – a system that is fully scalable and configurable for a wide range of live sound and installation applications. The QL210 is available in three configurations to suit regional and global deployment requirements:

– A passive model for the Indian market using NL4/NL8 original Neutrik Speakon connectors  
– A passive model for international markets equipped with TRUCON connectors  
– A fully active configuration pre-matched with N-Labs DNA amplifier systems for plug-and-play convenience

Additionally, an active QL210 variant – featuring built-in Dante/AES-67 processing with universal auto-switching power supply – is available for international installations and global touring sound projects.

The QL210 will be showcased at all major global exhibitions where N-Labs is set to participate, including PALM Expo, NAMM Show, ISE Barcelona, and InfoComm, throughout 2026.

Don’t forget to explore the best from N-Labs.`,
        image1,

      });

      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <div className="dante-details-page">
      {/* Banner */}
      <div style={{ position: "relative" }}>
        <img alt="press release" src={pressBanner} className="banner" />
      </div>

      {data ? (
        <div className="container main-margin">
          <h1 className="press-title">{data.title}</h1>
          <p className="date"><strong>Date:</strong> {data.date}</p>

          {/* Row 1 – Image left, text right */}
          <div className="fixWithGrid col2">
            <div className="press-image">
              <img src={data.image1} alt="QL210 Preview" />
            </div>
            <div className="press-text">
              <div className="description">
                {data.description.split("\n\n").slice(0, 3).map((para, idx) =>
                  <p key={idx}>{para.trim()}</p>
                )}
              </div>
            </div>
          </div>
       </div>
  
      ) : (
        <p>Loading QL210 details...</p>
      )}
    </div>
  );
}

export default QLDetails;
