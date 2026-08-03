import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import pressBanner from "./PRESS.png";
import iseImage1 from "./ise1.png"; // replace with actual ISE image
import iseImage2 from "./ise2.png"; // replace with actual ISE image
import "./style.scss";

function IseDetail() {
  const { setLoading } = useContext(DataContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setData({
        title: "N-LABS Successfully Wraps Up a Strong Showcase at ISE 2026",
        date: "6 February, 2026",
        description: `N-LABS wrapped up its participation at Integrated Systems Europe (ISE) 2026, highlighting its growing expertise in professional AV and networked audio solutions. The exhibition offered a hands-on platform for system integrators, consultants, and AV professionals to explore practical, scalable solutions for complex installations.

At the N-LABS booth, visitors experienced live demonstrations of integrated loudspeaker systems, amplification, and signal processing workflows. Attention focused on operational reliability, ease of configuration, and real-world performance across venues of different sizes. Conversations also explored modern installation challenges, system scalability, and networked audio management, emphasizing the brand's commitment to practical engineering.

ISE 2026 provided the perfect environment to strengthen international partnerships and build connections with new collaborators. Feedback from attendees reinforced the importance of precise system design, intuitive control, and reliable performance, which remain central to N-LABS' product philosophy.

The event also offered insight into emerging trends in AV integration and installation practices, helping N-LABS shape future product development. The company thanks all partners, integrators, and AV professionals who visited the booth and contributed to a successful show.

Engineering for integration. Designed for reliable performance. 🌐🔊`,
        image1: iseImage1,
        image2: iseImage2,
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
              <img src={data.image1} alt="N-LABS at ISE 2026" />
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
              <img src={data.image2} alt="N-LABS Global Presence at ISE 2026" />
            </div>
          </div>
        </div>
      ) : (
        <p>Loading ISE details...</p>
      )}
    </div>
  );
}

export default IseDetail;
