import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import pressBanner from "./PRESS.png";
import nammImage1 from "./nammm.png"; // replace with your NAMM image
import nammImage2 from "./nnn.png"; // replace with your NAMM image
import "./style.scss";

function NammDetail() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setData({
        title: "N-LABS Marks a Successful Global Chapter at NAMM Show 2026",
        date: "January 24, 2026",
       description: `N-LABS proudly concludes its participation at the NAMM Show 2026, marking a defining moment in the brand’s international journey. The event represented more than an exhibition — it was a statement of intent, showcasing N-LABS’ evolution as a globally focused professional audio manufacturer.

Throughout the show, the N-LABS booth became a meeting point for sound professionals, system integrators, consultants, rental companies, and audio enthusiasts from across continents. Conversations ranged from system design philosophies to real-world deployment challenges, offering valuable insight into how professional audio expectations continue to evolve worldwide.

Live product demonstrations allowed visitors to experience the clarity, consistency, and control that define N-LABS engineering. Attendees explored the brand’s approach to processing, amplification, and loudspeaker integration, with particular interest in performance stability, scalability, and ease of system optimization across different applications.

NAMM 2026 also provided an opportunity to strengthen global relationships and initiate new partnerships, reinforcing N-LABS’ commitment to long-term collaboration and international support. The positive feedback received during the show further validated the brand’s focus on delivering practical innovation backed by reliable engineering.

We extend our sincere gratitude to the global audio community for the encouragement, trust, and enthusiasm shown throughout the event. As N-LABS continues its global expansion, the insights and connections formed at NAMM 2026 will play a vital role in shaping the next chapter of innovation and performance.

Where innovation meets the future of audio. 🎶🌍`,
        image1: nammImage1,
        image2: nammImage2,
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
          <p className="date">
            <strong>Date:</strong> {data.date}
          </p>

          {/* Row 1 – Image Left, Text Right */}
          <div className="fixWithGrid col2">
            <div className="press-image">
              <img src={data.image1} alt="N-LABS at NAMM Show 2026" />
            </div>

            <div className="press-text">
              <div className="description">
                {data.description
                  .split("\n\n")
                  .slice(0, 3)
                  .map((para, idx) => (
                    <p key={idx}>{para.trim()}</p>
                  ))}
              </div>
            </div>
          </div>

          {/* Row 2 – Text Left, Image Right */}
          <div className="fixWithGrid col2">
            <div className="press-text">
              <div className="description">
                {data.description
                  .split("\n\n")
                  .slice(3)
                  .map((para, idx) => (
                    <p key={idx}>{para.trim()}</p>
                  ))}
              </div>
            </div>

            <div className="press-image">
              <img src={data.image2} alt="N-LABS Global Presence at NAMM 2026" />
            </div>
          </div>
        </div>
      ) : (
        <p>Loading NAMM details...</p>
      )}
    </div>
  );
}

export default NammDetail;
