import { Link } from "react-router-dom";

export default function About() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5" }}>

      <section style={heroBanner}>
        <p style={eyebrowStyle}>About Us</p>
        <h1 style={heroHeading}>
          The Backbone of{" "}
          <span style={{ color: "#3EAD72" }}>Industrial Supply</span>
        </h1>
        <p style={heroSub}>
          Ishanya Industries — a trusted name in high-grade industrial raw material supply across India.
        </p>
      </section>

      <section style={sectionStyle}>
        <div style={twoCol}>
          <div>
            <p style={sectionTag}>Who We Are</p>
            <h2 style={sectionHeading}>Reliable. Consistent. Quality-Driven.</h2>
            <p style={bodyText}>
              Ishanya Industries is a trusted and growing name in industrial raw material supply across India.
              With a strong commitment to quality, consistency, and customer satisfaction, we have established
              ourselves as a reliable partner for industries that depend on high-grade raw materials for their operations.
            </p>
            <p style={{ ...bodyText, marginTop: "14px" }}>
              We understand that raw materials are the backbone of any industrial process. Even a small compromise
              in quality can lead to major losses. That is why every product we supply meets strict quality standards
              and delivers consistent real-world performance.
            </p>
          </div>
          <div style={statGrid}>
            {[
              { num: "6+", label: "Product Lines" },
              { num: "500+", label: "Bulk Orders" },
              { num: "Pan-India", label: "Supply Reach" },
              { num: "100%", label: "Quality Assured" },
            ].map((s) => (
              <div key={s.label} style={statCard}>
                <div style={statNum}>{s.num}</div>
                <div style={statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={darkSection}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 48px" }}>
          <div style={twoColEqual}>
            <div style={mvCard}>
              <div style={mvIcon}>◈</div>
              <h3 style={mvTitle}>Our Mission</h3>
              <p style={bodyText}>
                To provide industries with reliable, high-quality raw materials that help them achieve efficiency,
                productivity, and long-term growth — through transparency, consistency, and excellence in every order.
              </p>
            </div>
            <div style={mvCard}>
              <div style={mvIcon}>◉</div>
              <h3 style={mvTitle}>Our Vision</h3>
              <p style={bodyText}>
                To expand across India and become one of the leading suppliers of industrial raw materials —
                building lasting client relationships by consistently meeting expectations and supporting growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <p style={sectionTag}>Why Choose Us</p>
        <h2 style={sectionHeading}>Our Strengths</h2>
        <div style={whyGrid}>
          {[
            { icon: "▣", title: "High-Quality Materials", desc: "Every product meets strict industrial-grade quality standards." },
            { icon: "◎", title: "Timely Delivery", desc: "Reliable logistics ensuring on-time delivery across India." },
            { icon: "◈", title: "Competitive Pricing", desc: "Best-in-class pricing for bulk and long-term orders." },
            { icon: "◉", title: "Customer Trust", desc: "Long-term partnerships built on transparency and results." },
            { icon: "▲", title: "Consistent Supply", desc: "Steady availability to keep your operations uninterrupted." },
            { icon: "◆", title: "Dedicated Support", desc: "A team committed to quality, logistics, and client success." },
          ].map((w) => (
            <div key={w.title} style={whyCard}>
              <div style={whyIconStyle}>{w.icon}</div>
              <h4 style={whyTitle}>{w.title}</h4>
              <p style={whyDesc}>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={darkSection}>
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 48px", textAlign: "center" }}>
          <p style={sectionTag}>What We Supply</p>
          <h2 style={sectionHeading}>Our Product Range</h2>
          <p style={{ ...bodyText, maxWidth: "640px", marginBottom: "36px", margin: "0 auto 36px" }}>
            Each product is carefully sourced to deliver maximum efficiency and reliability across industrial applications.
          </p>
          <div style={productList}>
            {[
              { name: "Briquettes", desc: "Efficient, eco-friendly fuel alternative for industrial heating and steel furnaces." },
              { name: "Calcium Fluoride", desc: "Widely used as steel flux and in chemical manufacturing processes." },
              { name: "Graphite", desc: "Excellent thermal and electrical properties for electrodes and lubricants." },
              { name: "Ferrous Powder & Lumps", desc: "Used in metal processing, melting, and recycling plants." },
              { name: "Bentonite", desc: "Natural mineral for drilling, foundry, construction, and pelletization." },
              { name: "DVM", desc: "Dolomite and value minerals for specialized metallurgical industrial applications." },
            ].map((p, i) => (
              <div key={p.name} style={productRow}>
                <span style={productIndex}>0{i + 1}</span>
                <div>
                  <h4 style={{ fontSize: "15px", color: "#F0EDE5", marginBottom: "4px" }}>{p.name}</h4>
                  <p style={{ fontSize: "13px", color: "#9A9688", lineHeight: "1.6", margin: 0 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sectionStyle}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <p style={sectionTag}>Our Commitment</p>
          <h2 style={sectionHeading}>Quality at Every Stage</h2>
          <p style={bodyText}>
            From sourcing to delivery, we maintain strict quality checks at every stage. Our team is dedicated to
            maintaining quality standards, handling logistics, and providing excellent customer support — ensuring
            businesses run efficiently without interruptions.
          </p>
          <p style={{ ...bodyText, marginTop: "14px" }}>
            Customer satisfaction is our top priority. Whether it is a small order or a bulk requirement, we handle
            every client with the same level of dedication and professionalism — building trust through value.
          </p>
        </div>
      </section>

      <section style={ctaBanner}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "32px", color: "#fff", marginBottom: "10px" }}>
          Partner with Ishanya Industries
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", marginBottom: "28px" }}>
          Trusted by Industries &nbsp;·&nbsp; Quality Assured &nbsp;·&nbsp; Pan-India Supply
        </p>
        <Link to="/contact">
          <button style={ctaBtn}>Get in Touch</button>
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

const eyebrowStyle = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "16px",
};

const heroHeading = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(32px, 4vw, 52px)",
  lineHeight: "1.15",
  marginBottom: "20px",
};

const heroSub = {
  fontSize: "16px",
  color: "#9A9688",
  maxWidth: "560px",
  margin: "0 auto",
  lineHeight: "1.7",
};

const sectionStyle = {
  padding: "80px 48px",
  maxWidth: "960px",
  margin: "0 auto",
  textAlign: "center",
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
  fontSize: "clamp(24px, 3vw, 36px)",
  color: "#F0EDE5",
  marginBottom: "20px",
};

const bodyText = {
  fontSize: "15px",
  color: "#9A9688",
  lineHeight: "1.8",
  margin: 0,
};

const twoCol = {
  display: "flex",
  gap: "60px",
  alignItems: "flex-start",
  flexWrap: "wrap",
  justifyContent: "center",
};

const twoColEqual = {
  display: "flex",
  gap: "24px",
  flexWrap: "wrap",
};

const statGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
  width: "300px",
  flexShrink: 0,
  margin: "0 auto",
};

const statCard = {
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "20px",
  textAlign: "center",
};

const statNum = {
  fontFamily: "Georgia, serif",
  fontSize: "28px",
  color: "#B8860B",
  marginBottom: "4px",
};

const statLabel = {
  fontSize: "11px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#9A9688",
};

const mvCard = {
  flex: 1,
  minWidth: "260px",
  background: "#0D0F0E",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "32px 28px",
};

const mvIcon = {
  fontSize: "24px",
  color: "#3EAD72",
  marginBottom: "14px",
};

const mvTitle = {
  fontFamily: "Georgia, serif",
  fontSize: "20px",
  color: "#F0EDE5",
  marginBottom: "12px",
};

const whyGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "16px",
  marginTop: "36px",
};

const whyCard = {
  flex: "1 1 260px",
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.18)",
  borderRadius: "4px",
  padding: "24px 20px",
};

const whyIconStyle = {
  fontSize: "20px",
  color: "#3EAD72",
  marginBottom: "10px",
};

const whyTitle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "#F0EDE5",
  marginBottom: "6px",
};

const whyDesc = {
  fontSize: "13px",
  color: "#9A9688",
  lineHeight: "1.6",
  margin: 0,
};

const productList = {
  display: "flex",
  flexDirection: "column",
  gap: "0px",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  overflow: "hidden",
};

const productRow = {
  display: "flex",
  gap: "20px",
  alignItems: "flex-start",
  padding: "20px 24px",
  borderBottom: "1px solid rgba(184,134,11,0.15)",
  background: "#0D0F0E",
};

const productIndex = {
  fontFamily: "Georgia, serif",
  fontSize: "22px",
  color: "rgba(184,134,11,0.25)",
  flexShrink: 0,
  marginTop: "2px",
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
  padding: "13px 30px",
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