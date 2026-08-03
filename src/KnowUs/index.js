import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import imgAboutUs from "./KNOW US.png";
import "./style.scss";

function KnowUs() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(3);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

  return (
    <div className="know-us-page">
      <Helmet>
        <title>Know Us | N-Labs</title>
        <meta name="keywords" content="history, know, about, us, our, vision, profile, company, past" />
        <meta name="description" content="Showcase of N-labs history, vision, mission, future goal, and product range." />
      </Helmet>

      {/* ── Hero ── */}
      <div className="hero-section">
        <img alt="about us" src={imgAboutUs} className="banner" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="heading">KNOW US</h1>
            <div className="gold-line" />
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="container page-content">
        <span className="section-label">Our Story</span>

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-block">
            <span className="stat-number">2011</span>
            <span className="stat-label">Established</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">30+</span>
            <span className="stat-label">Years of Expertise</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">Pan-India</span>
            <span className="stat-label">Presence</span>
          </div>
          <div className="stat-block">
            <span className="stat-number">2023</span>
            <span className="stat-label">Palm Awards</span>
          </div>
        </div>

        <p>
          Established in 2011, <strong>N-LABS</strong> draws on over three decades of expertise in
          the audio industry, with a strong Pan-India presence and a diverse range of A.V. solutions.
        </p>

        <p>
          Our vision is to design, build, and manufacture next-generation audio products that deliver
          innovative, high-quality solutions meeting international standards — indigenously developed
          to serve the evolving needs of modern audio applications.
        </p>

        <p>
          Our core offerings include{" "}
          <a href="/products/amplifiers">Power Amplifiers</a>,{" "}
          <a href="/products/cabinets">Line Array Systems</a>,{" "}
          <a href="/products/processors">Processors</a>, audio processors &amp; many more — all designed and
          built in-house. Complete control over manufacturing makes us a truly innovative and
          cost-effective Indian brand with global quality.
        </p>

        <p>
          We are committed to continuous improvement and comprehensive after-sales service &amp;
          support, improving customer experience to the highest level in the industry, keeping the{" "}
          <strong>"USER FIRST Approach"</strong>.
        </p>

        {/* Award callout */}
        <div className="award-callout">
          <div className="award-icon"><TrophyIcon /></div>
          <div className="award-text">
            <h3>Palm Sound &amp; Lights Awards 2023</h3>
            <p>
              Recognized as the <strong>"Best Indigenous Design and Manufacturer of Amplifier
              Components"</strong> at the 11th Edition — for delivering products that meet
              international standards and adequately fulfil global demands.
            </p>
          </div>
        </div>

        <p>
          After becoming one of India's most trusted audio brands with a leading market share, we
          are now stepping into the consumer space with our new venture,{" "}
          <strong>"NBUZZ"</strong> — a lifestyle-driven subsidiary of N-LABS, taking sound
          innovation one step further.
        </p>

        <p>
          Don't forget to check out our consumer range of products at{" "}
          <a href="https://nbuzzavl.com/" target="_blank" rel="noopener noreferrer">
            nbuzzavl.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
      <polyline points="8 21 12 17 16 21" />
      <line x1="12" y1="17" x2="12" y2="11" />
      <path d="M7 4H4a2 2 0 0 0-2 2v2a4 4 0 0 0 4 4h.5" />
      <path d="M17 4h3a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4h-.5" />
      <path d="M7 4a5 5 0 0 0 10 0H7z" />
    </svg>
  );
}

export default KnowUs;