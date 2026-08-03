import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import pressBanner from "./PRESS.png"; // replace with your press banner image
import image1 from "./Palm.jpeg"; // replace with your PALM image
import "./style.scss";

function Palm() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setData({
        title: "N-Labs Showcases Immersive Audio Innovations at PALM Expo 2026",
        date: "May 2026",
        description: `N-Labs is set to make a powerful impact at PALM Expo 2026, India’s leading exhibition for professional audio, lighting, and entertainment technology. With a vision to redefine sound experiences, N-Labs will present a dynamic and immersive showcase highlighting its latest innovations in commercial and experiential audio solutions.

At PALM, visitors will get an exclusive opportunity to explore N-Labs’ Commercial Audio Solutions, designed for scalable, high-performance installations across retail, hospitality, corporate, and public environments. Engineered with precision and reliability, these systems deliver clarity, consistency, and powerful output tailored for modern spaces.

Taking the experience further, N-Labs will introduce Immersive & Cinematic Audio Experiences, demonstrating how sound can transform environments into engaging, emotionally rich spaces. From surround sound environments to high-definition audio mapping, attendees will witness cutting-edge technology in action.

The brand will also host an Exclusive Guided Product & Technology Tour, offering visitors a deep dive into N-Labs’ engineering philosophy, product ecosystem, and real-world applications. This guided experience is designed to give industry professionals valuable insights into system design, integration, and performance optimization.

Adding energy to the showcase, Live Performances will highlight the power and versatility of N-Labs systems in real-time scenarios, demonstrating their capability to handle dynamic and demanding audio environments with ease.

To create a more engaging and relaxed networking space, N-Labs introduces a unique Virtual Café Experience, where visitors can connect, interact, and discuss ideas in an informal yet tech-driven setting.

With innovation at its core, N-Labs continues to push boundaries in professional audio, delivering solutions that combine technology, design, and performance.

Experience the vibe. Experience the future of sound. Experience N-Labs at PALM 2026.`,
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
              <img src={data.image1} alt="PALM Expo Preview" />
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
        <p>Loading PALM details...</p>
      )}
    </div>
  );
}

export default Palm;