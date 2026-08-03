import { Helmet } from "react-helmet";
import { useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";
import OEM from "./ODM.png";
import "./style.scss";

const WHATSAPP_LINK =
  "https://wa.me/91XXXXXXXXXX?text=Hi%20N-Labs%2C%20I%27m%20interested%20in%20OEM%20%26%20ODM%20partnership.";

function Oem() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(5);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

  return (
    <div className="oem-page">
      <Helmet>
        <title>OEM &amp; ODM | N-Labs</title>
        <meta name="keywords" content="oem, odm, manufacturing, audio, partnership, n-labs" />
        <meta name="description" content="OEM & ODM manufacturing partnership with N-Labs." />
      </Helmet>

      {/* ── Hero ── */}
      <div className="hero-section">
        <img alt="OEM" src={OEM} className="banner" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="heading">OEM &amp; ODM</h1>
            <div className="gold-line" />
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="container page-content">
        <span className="section-label">Partnership</span>
        <p className="greeting">Welcome to N-LABS,</p>

        <p>
          Where innovation meets craftsmanship in professional audio. Backed by a rich legacy in
          sound engineering, we design and manufacture cutting-edge solutions built for performance,
          reliability, and global standards.
        </p>

        <p>
          We're excited to expand our reach with our <strong>OEM &amp; ODM services</strong>. From
          concept to creation, we partner with your brand to design, develop, and customize audio
          products that carry your identity while delivering world-class performance. Powered by our
          advanced in-house manufacturing facility, we ensure products that don't just meet
          expectations — they exceed them.
        </p>

        {/* ── Cards ── */}
        <div className="highlight-grid">
          {[
            { icon: <FactoryIcon />, title: "In-House Manufacturing", desc: "Fully integrated production with precision at every stage." },
            { icon: <ShieldIcon />,  title: "Precision & Consistency",  desc: "Cost-efficient processes without compromise on quality." },
            { icon: <SupportIcon />, title: "After-Sales Support",      desc: "Dedicated support ensuring unmatched partner confidence." },
            { icon: <GrowthIcon />,  title: "Scalable Growth",          desc: "The ideal distribution partner for long-term market success." },
          ].map(({ icon, title, desc }) => (
            <div className="highlight-card" key={title}>
              <div className="card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <p>
          Our user-first philosophy is backed by <strong>dedicated after-sales support</strong>,
          ensuring every partner and customer enjoys unmatched confidence in our products.
        </p>
        <p>
          Together with N-LABS, let's redefine audio innovation, strengthen market opportunities,
          and amplify success across every stage.
        </p>

        {/* ── CTA ── */}
        <div className="cta-banner">
          <p className="cta-text">
            Ready to build something exceptional?{" "}
            <span>Partner with N-LABS today.</span>
          </p>
          <a href="https://wa.me/+919409767676" target="_blank" rel="noopener noreferrer" className="cta-link">
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Icons ── */
function FactoryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="12" y1="12" x2="12" y2="16" />
      <line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function SupportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 20a6 6 0 0 0-12 0" />
      <circle cx="12" cy="10" r="4" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}
function GrowthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L.057 23.57a.5.5 0 0 0 .611.611l5.715-1.471A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.9 9.9 0 0 1-5.031-1.371l-.361-.214-3.741.963.99-3.617-.235-.374A9.861 9.861 0 0 1 2.1 12C2.1 6.534 6.534 2.1 12 2.1S21.9 6.534 21.9 12 17.466 21.9 12 21.9z" />
    </svg>
  );
}

export default Oem;