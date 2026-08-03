import { Helmet } from "react-helmet";
import { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import { Link } from "react-router-dom";
import iconDownload from "../Downloads/download.svg";
import about from "./PRESS.png";
import namm from "./namm-black.jpeg";
import na from "./1.jpeg";
import is from "./6.png";
import ISE from "./ISESPAIN.png";
import QLA from "./ql210.png";
import Dna from "./Mdna.png";
import Palm from "./Palm.jpeg";
import Pj from "./pj.png";
import Namm from "./nnn.png";
import Ise from "./ise1.png";
import "./style.scss";

function Press() {
  const { setVariant, setActiveIndex, setLoading } = useContext(DataContext);
  const [showAllPR, setShowAllPR] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [mapModal, setMapModal] = useState(null);

  useEffect(() => {
    setVariant(true);
    setActiveIndex(4);
    setLoading(false);
  }, [setVariant, setActiveIndex, setLoading]);

  /* ── Press Releases ── */
  const pressReleases = [
    {
      image: Palm,
      title: "N-Labs Showcases Immersive Audio Innovations at PALM Expo 2026",
      date: "May 1, 2026",
      excerpt:
        "N-Labs is set to make a powerful impact at PALM Expo 2026, India's leading exhibition for professional audio, lighting, and entertainment technology. With a vision to redefine sound experiences, N-Labs will present a dynamic and immersive showcase highlighting its latest innovations in commercial and experiential audio solutions.",
      link: "/press/palm",
    },
    {
      image: Ise,
      title: "N-LABS Concludes a Strong International Showcase at ISE 2026",
      date: "6 February, 2026",
      excerpt:
        "N-LABS wrapped up its participation at Integrated Systems Europe (ISE) 2026, highlighting its growing expertise in professional AV and networked audio solutions.",
      link: "/press/ise-detail",
    },
    {
      image: Namm,
      title: "N-LABS Marks a Successful Global Chapter at NAMM Show 2026",
      date: "Jan 24, 2026",
      excerpt:
        "N-LABS proudly concludes a landmark presence at the NAMM Show 2026, reinforcing its global vision of innovation, performance, and sound excellence.",
      link: "/press/namm-detail",
    },
    {
      image: QLA,
      title: "N-Labs Launches the New QL210 Passive Line Array",
      date: "Nov 15, 2025",
      excerpt:
        "The QL210 marks a new milestone — a lightweight, powerful line array system engineered in India for global touring and installations.",
      link: "/press/ql-details",
    },
    {
      image: Pj,
      title: "N-Labs Appoints Ms. Pooja Joshi as Head of Marketing",
      date: "Nov 5, 2025",
      excerpt:
        "N-Labs welcomes Ms. Pooja Joshi to accelerate global expansion with her 18+ years of professional leadership experience.",
      link: "/press/pooja",
    },
    {
      image: na,
      title: "N-Labs Becomes First Indian Brand with Verified GLL Data",
      date: "Oct 2, 2025",
      excerpt:
        "First Indian manufacturer to provide AFMG-approved GLL files for precise acoustic modeling and predictable results.",
      link: "/press/gll-details",
    },
    {
      image: is,
      title: "N-Labs Joins Elite Group of Dante-Certified Manufacturers",
      date: "September 15, 2025",
      excerpt:
        "N-Labs becomes one of India's first professional audio brands to achieve Dante certification with globally compliant solutions.",
      link: "/press/d-details",
    },
  ];

  const visiblePR = showAllPR ? pressReleases : pressReleases.slice(0, 2);

  /* ── Public Notices ── */
  const SOPLinksPrefix = "/database/SOPS/";
  const SopLinks = [
    { title: "01-08-2024 – English",    fileName: "NOTICE IPR.pdf" },
    { title: "E-Waste Management",       fileName: "booklet ewaste.pdf" },
    { title: "Plan and Awareness",       fileName: "Plan and Awareness.pdf" },
  ];

  /* ── Events ── */
  const events = [
    { number: "01", name: "ACE REFLECT – CHENNAI",       booth: "C-30",                              month: "MAY 2026",       dates: "23 – 24", venue: "Chennai Trade Centre, Nandambakkam",                    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3451746825867!2d80.18981020000001!3d13.013677349999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267345cb07d5b%3A0x7d6459212d295bdf!2sChennai%20Trade%20Centre%20-%20Nandambakkam!5e0!3m2!1sen!2sin!4v1770816459240!5m2!1sen!2sin" },
    { number: "02", name: "PALM EXPO 2026",               booth: "Hall 2, B01",                       month: "MAY 2026",       dates: "28 – 30", venue: "BEC, NESCO, Goregaon East, Mumbai",                    experienceZone: "THE GRANDE HALL", mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.0366806163447!2d72.85592249999999!3d19.1498716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b744fc7ddee9%3A0xba14420e156f6978!2sBEC%20Mumbai!5e0!3m2!1sen!2sin!4v1769427058990!5m2!1sen!2sin" },
    { number: "03", name: "INFOCOMM USA – 2026",          booth: "N6157",                             month: "JUNE 2026",      dates: "17 – 19", venue: "Las Vegas Convention Center, Las Vegas, Nevada",        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3222.4723746491904!2d-115.15739797431979!3d36.1307101051526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c46640af22e7%3A0xa93a4afe2fe7b046!2sLas%20Vegas%20Convention%20Center!5e0!3m2!1sen!2sin!4v1774698521861!5m2!1sen!2sin" },
    { number: "04", name: "PROAE SHOW AHMEDABAD",         booth: "TBD",                               month: "JUNE 2026",      dates: "18 – 20", venue: "Vigyan Bhawan Science City, Ahmedabad",                mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.526927934487!2d72.4951918753155!3d23.07779907913504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9dd1d3d9cd79%3A0xe620538d49e61b0b!2sVigyan%20Bhawan%20Science%20City!5e0!3m2!1sen!2sin!4v1773036562807!5m2!1sen!2sin" },
    { number: "05", name: "ACE REFLECT – RAIPUR",         booth: "R-29a",                             month: "JUNE 2026",      dates: "20 – 21", venue: "Hotel Babylon International, Raipur",                   mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29749.21614058607!2d81.66037890000001!3d21.2456433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddff5c685945%3A0xf69b5cd8c2b537d0!2sBabylon%20International%2C%20Raipur!5e0!3m2!1sen!2sin!4v1770816501295!5m2!1sen!2sin" },
    { number: "06", name: "INFOCOMM ASIA",                booth: "D01",                               month: "JULY 2026",      dates: "15 – 17", venue: "Queen Sirikit National Convention Center, Bangkok",     mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.899476653406!2d100.55898219999999!3d13.724535399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29f1a5c9887b3%3A0x230edac05ae63ab7!2sQueen%20Sirikit%20National%20Convention%20Center!5e0!3m2!1sen!2sin!4v1770794991718!5m2!1sen!2sin" },
    { number: "07", name: "ACE REFLECT – JAIPUR",         booth: "J-6a",                              month: "JULY 2026",      dates: "18 – 19", venue: "Jaipur Exhibition & Convention Centre (JECC)",         mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.7315922202965!2d75.8262072!3d26.7848245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc99e307d585d%3A0xb7c1558211eb55c0!2sJECC!5e0!3m2!1sen!2sin!4v1770816543970!5m2!1sen!2sin" },
    { number: "08", name: "PROWAVE EXPO – HYDERABAD",     booth: "Hall 3, PW96 & Hall 5, PW40",       month: "JULY 2026",      dates: "23 – 25", venue: "Classic Convention Three, Hyderabad",                   mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.889772932162!2d78.3940162!3d17.272566899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbbc2ff4d7fbfd%3A0xed3358d045420748!2sClassic%20Convention%20Three!5e0!3m2!1sen!2sin!4v1769428064362!5m2!1sen!2sin" },
    { number: "09", name: "ACE REFLECT – COIMBATORE",     booth: "T-2",                               month: "AUGUST 2026",    dates: "8 – 9",   venue: "Codissia Trade Fair (Hall A), Coimbatore",              mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.956854161997!2d77.02358371744381!3d11.0418618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857ec58e64475%3A0x3503ee63b35ff449!2sCodissia%20Hall%20A!5e0!3m2!1sen!2sin!4v1770816590835!5m2!1sen!2sin" },
    { number: "10", name: "AAKAR 2026 – NOIDA",           booth: "1515",                              month: "AUGUST 2026",    dates: "19 – 22", venue: "India Expo Mart, Greater Noida, UP",                    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.678067953203!2d77.49659627459376!3d28.459119475759856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc1dbf302d055%3A0x88101ff020a385e5!2sIndia%20Expo%20Mart!5e0!3m2!1sen!2sin!4v1771247088960!5m2!1sen!2sin" },
    { number: "11", name: "INFOCOMM INDIA – 2026",        booth: "F25",                               month: "SEPTEMBER 2026", dates: "16 – 18", venue: "Jio World Convention Centre, BKC, Mumbai",              mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0254209711143!2d72.86547901744385!3d19.0626199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91ce5566167%3A0x399bdb06fab68a7e!2sJio%20World%20Convention%20Centre!5e0!3m2!1sen!2sin!4v1769428491620!5m2!1sen!2sin" },
    { number: "12", name: "ACE TECH – BENGALURU",         booth: "Hall 3, A7",                        month: "OCTOBER 2026",   dates: "9 – 11",  venue: "Bangalore International Exhibition Centre",              mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124371.28886078621!2d77.40627465820312!3d13.060937500000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae230fc2c05a79%3A0xd7bb786aae231528!2sBangalore%20International%20Exhibition%20Centre!5e0!3m2!1sen!2sin!4v1770795137120!5m2!1sen!2sin" },
    { number: "13", name: "ASIA BROADCASTING & INFOTAINMENT SHOW - MUMBAI",    booth: "Hall 3, J07",  month: "OCTOBER 2026",   dates: "22 – 24", venue: "JIO WORLD CONVENTION CENTRE",              mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.008959208202!2d72.86432361150435!3d19.063343702293807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91ce5566167%3A0x399bdb06fab68a7e!2sJio%20World%20Convention%20Centre!5e0!3m2!1sen!2sin!4v1779702240195!5m2!1sen!2sin"},
    { number: "14", name: "PROWAVE EXPO – KOCHI",         booth: null,                                month: "NOVEMBER 2026",  dates: "17 – 19", venue: "Adlux Convention Centre, Kochi",                        mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.3254884737753!2d76.372737!3d10.235311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0806adca2f98e9%3A0x5102c59ae7833f04!2sAdlux%20International%20Convention%20Center!5e0!3m2!1sen!2sin!4v1769428096540!5m2!1sen!2sin" },
    { number: "15", name: "ACE TECH – MUMBAI",            booth: "Hall 3, G-3-4",                     month: "NOVEMBER 2026",  dates: "19 – 22", venue: "NESCO Bombay Exhibition Centre, Mumbai",                experienceZone: "YES", mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.022289148625!2d72.8535788!3d19.1505016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7ca86e01c89%3A0xa987fb34838933c4!2sBombay%20Exhibition%20Centre!5e0!3m2!1sen!2sin!4v1770795245086!5m2!1sen!2sin" },
    { number: "16", name: "ACE TECH – DELHI",             booth: "Hall 5, A5-40",                     month: "DECEMBER 2026",  dates: "17 – 20", venue: "Bharat Mandapam, Pragati Maidan, Delhi",                experienceZone: "YES", mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.339250474204!2d77.2425191!3d28.619592800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce328e21150a5%3A0x1db02b6d0ba0702a!2sBharat%20Mandapam!5e0!3m2!1sen!2sin!4v1770795308563!5m2!1sen!2sin" },
    { number: "17", name: "ACE TECH – HYDERABAD 2027",    booth: null,                                month: "JANUARY 2027",   dates: "22 – 24", venue: "HITEX Exhibition Centre, Hyderabad",                    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.7746446079586!2d78.3765787!3d17.470497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb922d7708a939%3A0x6608389e21aa1310!2sHITEX!5e0!3m2!1sen!2sin!4v1770795377239!5m2!1sen!2sin" },
    { number: "18", name: "NAMM SHOW – 2027",             booth: "TBD · ACC North Level 2 – Demo Room", month: "JANUARY 2027", dates: "28 – 30", venue: "Anaheim Convention Centre, Anaheim, California, USA",  mapSrc: null, image: namm },
    { number: "19", name: "ISE SPAIN – 2027",             booth: "8D350",                             month: "FEBRUARY 2027",  dates: "2 – 5",   venue: "Fira de Barcelona, Gran Via, Barcelona, Spain",         mapSrc: null, image: ISE },
  ];

  const visibleEvents = showAllEvents ? events : events.slice(0, 2);

  return (
    <div className="press-page">
      <Helmet>
        <title>Press | N-Labs</title>
        <meta name="description" content="Latest press releases, public notices and upcoming events from N-Labs." />
      </Helmet>

      {/* ── Hero ── */}
      <div className="hero-section">
        <img alt="press" src={about} className="banner" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="heading">PRESS &amp; EVENTS</h1>
            <div className="gold-line" />
          </div>
        </div>
      </div>

      {/* ── Press Releases ── */}
      <div className="press-section container">
        <span className="section-label">Press Releases</span>
        <h2 className="section-headline">
          Stories From<br />
          <em>N-Labs Newsroom</em>
        </h2>

        <div className="pr-grid">
          {visiblePR.map((pr, index) => (
            <div className="pr-card" key={index}>
              <div className="pr-card__image-wrap">
                <img src={pr.image} alt={pr.title} className="pr-card__image" />
              </div>
              <div className="pr-card__body">
                <p className="pr-card__date">{pr.date}</p>
                <h3 className="pr-card__title">{pr.title}</h3>
                <p className="pr-card__excerpt">{pr.excerpt}</p>
                <Link to={pr.link} className="pr-card__cta">
                  READ MORE <span className="pr-card__arrow">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {pressReleases.length > 2 && (
          <div className="toggle-btn-wrap">
            <button className="toggle-btn" onClick={() => setShowAllPR(!showAllPR)}>
              {showAllPR ? "SHOW LESS" : "SEE MORE PRESS RELEASES"}
            </button>
          </div>
        )}
      </div>

      {/* ── Public Notices ── */}
      <div className="public-notice-section container">
        <span className="section-label">Documents</span>
        <h2 className="section-headline">
          Public<br />
          <em>Notices</em>
        </h2>

        <div className="notice-list">
          {SopLinks.map(({ fileName, title }, index) => (
            <a
              key={index}
              className="notice-item"
              target="_blank"
              rel="noreferrer"
              href={SOPLinksPrefix + fileName}
            >
              <span className="notice-item__icon">
                <img src={iconDownload} alt="download" />
              </span>
              <span className="notice-item__title">{title}</span>
              <span className="notice-item__arrow">↓</span>
            </a>
          ))}
        </div>
      </div>

      {/* ── Upcoming Events ── */}
      <div className="events-section container">
        <span className="section-label">Upcoming Events · 2026–27</span>
        <h2 className="section-headline">
          Where You'll Find<br />
          <em>N-Labs Next</em>
        </h2>

        <div className="events-grid">
          {visibleEvents.map((event) => (
            <div className="event-card" key={event.number}>
              <div className="event-card__left">
                <span className="event-card__number">{event.number}</span>
                <div className="event-card__info">
                  <h3 className="event-card__name">{event.name}</h3>
                  {event.booth && (
                    <p className="event-card__booth">Booth {event.booth}</p>
                  )}
                  <p className="event-card__venue">{event.venue}</p>
                  {event.experienceZone && event.experienceZone !== "YES" && (
                    <p className="event-card__experience">✦ EXPERIENCE ZONE: {event.experienceZone}</p>
                  )}
                  {event.experienceZone === "YES" && (
                    <p className="event-card__experience">✦ EXPERIENCE ZONE</p>
                  )}
                </div>

                {event.mapSrc ? (
                  <button
                    className="view-map-btn"
                    onClick={() => setMapModal({ src: event.mapSrc, title: event.name })}
                  >
                    <span className="view-map-btn__pin">◎</span>
                    VIEW ON MAP
                  </button>
                ) : event.image ? (
                  <div className="event-card__image-wrap">
                    <img src={event.image} alt={event.name} className="event-card__image" />
                  </div>
                ) : null}
              </div>

              <div className="event-card__date-badge">
                <span className="event-card__month">{event.month}</span>
                <span className="event-card__dates">{event.dates}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="toggle-btn-wrap">
          <button className="toggle-btn" onClick={() => setShowAllEvents(!showAllEvents)}>
            {showAllEvents ? "SHOW LESS EVENTS" : "SEE MORE EVENTS"}
          </button>
        </div>
      </div>

      {/* ── Map Modal ── */}
      {mapModal && (
        <div className="map-modal" onClick={() => setMapModal(null)}>
          <div className="map-modal__inner" onClick={(e) => e.stopPropagation()}>
            <div className="map-modal__header">
              <span className="map-modal__title">{mapModal.title}</span>
              <button className="map-modal__close" onClick={() => setMapModal(null)}>✕</button>
            </div>
            <iframe
              title={mapModal.title}
              src={mapModal.src}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Press;