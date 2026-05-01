import { Link } from "react-router-dom";

const openings = [
  {
    num: "01",
    title: "Operations Assistant",
    type: "Full-Time",
    location: "Visakhapatnam, AP",
    desc: "Support daily operations, coordinate with suppliers, and assist in managing inventory and logistics.",
  },
 
];

const values = [
  { icon: "◈", title: "Growth Focused", desc: "We invest in our people and create clear paths for career advancement." },
  { icon: "◉", title: "Team Culture", desc: "Collaborative, respectful, and hardworking environment at every level." },
  { icon: "▣", title: "Learning First", desc: "On-the-job training and skill development are part of who we are." },
];

export default function Career() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5", minHeight: "100vh" }}>

      <section style={heroBanner}>
        <p style={eyebrow}>Join Our Team</p>
        <h1 style={heroHeading}>
          Build Your Career at{" "}
          <span style={{ color: "#3EAD72" }}>Ishanya Industries</span>
        </h1>
        <p style={heroSub}>
          We are always looking for dedicated, hardworking individuals who want to grow
          in a dynamic industrial environment. Come build something meaningful with us.
        </p>
      </section>

      <section style={mainSection}>
        <p style={sectionTag}>Why Join Us</p>
        <h2 style={sectionHeading}>What We Offer</h2>
        <div style={valuesGrid}>
          {values.map((v) => (
            <div key={v.title} style={valueCard}>
              <div style={valueIcon}>{v.icon}</div>
              <h4 style={valueTitle}>{v.title}</h4>
              <p style={valueDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={darkSection}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 48px" }}>
          <p style={sectionTag}>Current Openings</p>
          <h2 style={sectionHeading}>Open Positions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "32px" }}>
            {openings.map((job) => (
              <div key={job.num} style={jobCard}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(62,173,114,0.4)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(184,134,11,0.2)"}
              >
                <div style={jobLeft}>
                  <span style={jobNum}>{job.num}</span>
                  <div>
                    <h3 style={jobTitle}>{job.title}</h3>
                    <p style={jobDesc}>{job.desc}</p>
                  </div>
                </div>
                <div style={jobMeta}>
                  <span style={jobTag}>{job.type}</span>
                  <span style={jobTag}>📍 {job.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={mainSection}>
        <div style={applyCard}>
          <div>
            <p style={sectionTag}>How to Apply</p>
            <h2 style={{ ...sectionHeading, marginBottom: "10px" }}>Send Us Your Resume</h2>
            <p style={applyBody}>
              If you are passionate about working in an industrial environment and want to build
              a strong career, we would love to hear from you. Email your resume and we will get back to you.
            </p>
          </div>
          <div style={applyRight}>
            <p style={applyLabel}>Send resume to</p>
            <a href="mailto:vatankumarpathak9394@gmail.com" style={applyEmail}>
              vatankumarpathak9394@gmail.com
            </a>
            <a href="mailto:vatankumarpathak9394@gmail.com" style={{ textDecoration: "none" }}>
<button
  onClick={() => {
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=vatankumarpathak9394@gmail.com",
      "_blank"
    );
  }}
  style={applyBtn}
>
  Apply Now →
</button>
            </a>
          </div>
        </div>
      </section>

      <section style={ctaBanner}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "30px", color: "#fff", marginBottom: "10px" }}>
          Have More Questions?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", marginBottom: "24px" }}>
          Reach out to us directly — we're happy to help.
        </p>
        <Link to="/contact">
          <button style={ctaBtn}>Contact Us</button>
        </Link>
      </section>

      <footer style={footerStyle}>
        <div>
          <p style={{ fontSize: "18px", color: "#B8860B", fontFamily: "Georgia, serif" }}>Ishanya Industries</p>
          <p style={{ fontSize: "13px", color: "#9A9688", marginTop: "4px" }}>Trusted Industrial Raw Materials Supplier — India</p>
        </div>
        <p style={{ fontSize: "13px", color: "#9A9688" }}>Bulk Orders | Fast Delivery | Pan-India Supply</p>
      </footer>

    </div>
  );
}


const heroBanner = {
  background: "linear-gradient(160deg, #0D0F0E 0%, #111510 60%, #0A0E0B 100%)",
  padding: "120px 48px 80px",
  textAlign: "center",
  borderBottom: "1px solid rgba(184,134,11,0.2)",
};

const eyebrow = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "16px",
};

const heroHeading = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(30px, 4vw, 50px)",
  lineHeight: "1.15",
  marginBottom: "20px",
};

const heroSub = {
  fontSize: "15px",
  color: "#9A9688",
  maxWidth: "540px",
  margin: "0 auto",
  lineHeight: "1.7",
};

const mainSection = {
  maxWidth: "960px",
  margin: "0 auto",
  padding: "80px 48px",
};

const darkSection = {
  background: "#1A1E1B",
  borderTop: "1px solid rgba(184,134,11,0.18)",
  borderBottom: "1px solid rgba(184,134,11,0.18)",
  padding: "80px 0",
};

const sectionTag = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "12px",
};

const sectionHeading = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(24px, 3vw, 34px)",
  color: "#F0EDE5",
  marginBottom: "32px",
};

const valuesGrid = {
  display: "flex",
  gap: "16px",
  flexWrap: "wrap",
};

const valueCard = {
  flex: "1 1 240px",
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.18)",
  borderRadius: "4px",
  padding: "24px 20px",
};

const valueIcon = {
  fontSize: "22px",
  color: "#3EAD72",
  marginBottom: "12px",
};

const valueTitle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "#F0EDE5",
  marginBottom: "8px",
};

const valueDesc = {
  fontSize: "13px",
  color: "#9A9688",
  lineHeight: "1.6",
  margin: 0,
};

const jobCard = {
  background: "#0D0F0E",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "24px 28px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "20px",
  flexWrap: "wrap",
  transition: "border-color 0.2s",
  cursor: "default",
};

const jobLeft = {
  display: "flex",
  gap: "20px",
  alignItems: "flex-start",
  flex: 1,
};

const jobNum = {
  fontFamily: "Georgia, serif",
  fontSize: "28px",
  color: "rgba(184,134,11,0.2)",
  flexShrink: 0,
  marginTop: "2px",
};

const jobTitle = {
  fontSize: "17px",
  fontWeight: "500",
  color: "#F0EDE5",
  marginBottom: "6px",
  fontFamily: "Georgia, serif",
};

const jobDesc = {
  fontSize: "13px",
  color: "#9A9688",
  lineHeight: "1.6",
  margin: 0,
};

const jobMeta = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  alignItems: "flex-end",
  flexShrink: 0,
};

const jobTag = {
  fontSize: "10px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#3EAD72",
  background: "rgba(62,173,114,0.1)",
  border: "1px solid rgba(62,173,114,0.2)",
  borderRadius: "2px",
  padding: "4px 10px",
  whiteSpace: "nowrap",
};

const applyCard = {
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "40px 36px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "40px",
  flexWrap: "wrap",
};

const applyBody = {
  fontSize: "14px",
  color: "#9A9688",
  lineHeight: "1.8",
  maxWidth: "440px",
  margin: 0,
};

const applyRight = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  alignItems: "flex-start",
  flexShrink: 0,
};

const applyLabel = {
  fontSize: "10px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#9A9688",
  margin: 0,
};

const applyEmail = {
  fontSize: "14px",
  color: "#B8860B",
  textDecoration: "none",
};

const applyBtn = {
  background: "#B8860B",
  color: "#0D0F0E",
  border: "none",
  padding: "11px 24px",
  fontSize: "12px",
  fontWeight: "500",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  borderRadius: "2px",
  cursor: "pointer",
  marginTop: "4px",
};

const ctaBanner = {
  background: "#2E7D52",
  padding: "72px 48px",
  textAlign: "center",
};

const ctaBtn = {
  background: "#fff",
  color: "#0D0F0E",
  border: "none",
  padding: "13px 28px",
  fontSize: "13px",
  fontWeight: "500",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  borderRadius: "2px",
  cursor: "pointer",
};

const footerStyle = {
  background: "#151916",
  borderTop: "1px solid rgba(184,134,11,0.2)",
  padding: "36px 48px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "16px",
};