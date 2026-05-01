import { Link } from "react-router-dom";

const products = [
  {
    num: "01",
    name: "Briquettes",
    desc: "High-density, eco-friendly fuel alternative for steel furnaces and industrial heating applications.",
    tags: ["Energy", "Steel", "Furnace"],
  },
  {
    num: "02",
    name: "Calcium Fluoride",
    desc: "Premium fluorspar used as steel flux and in chemical manufacturing and metallurgical processes.",
    tags: ["Metallurgy", "Chemical", "Flux"],
  },
  {
    num: "03",
    name: "Graphite",
    desc: "Industrial-grade graphite with excellent thermal and electrical properties for electrodes and lubricants.",
    tags: ["Electrodes", "Lubricants", "Refractory"],
  },
  {
    num: "04",
    name: "Phosphor Powder",
    desc: "Fine phosphor powder used in metal processing, alloying, and specialized industrial applications.",
    tags: ["Metal Processing", "Alloying"],
  },
  {
    num: "05",
    name: "Phosphor Lumps",
    desc: "Raw phosphor lumps serving as a key material for steel manufacturing and industrial production.",
    tags: ["Steel", "Manufacturing"],
  },
  {
    num: "06",
    name: "Bentonite",
    desc: "Natural sodium bentonite widely used in foundry, drilling, construction, and pelletization industries.",
    tags: ["Drilling", "Foundry", "Construction"],
  },
  {
    num: "07",
    name: "DVM",
    desc: "Dolomite and value minerals for specialized metallurgical, chemical, and industrial applications.",
    tags: ["Metallurgy", "Minerals"],
  },
];

export default function Products() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5" }}>

      <section style={heroBanner}>
        <p style={eyebrow}>What We Supply</p>
        <h1 style={heroHeading}>
          Our <span style={{ color: "#3EAD72" }}>Product Range</span>
        </h1>
        <p style={heroSub}>
          Industry-grade raw materials sourced and supplied with rigorous quality standards
          to meet the demands of modern manufacturing across India.
        </p>

        <div style={statsStrip}>
          {[
            { num: "7+", label: "Products" },
            { num: "500+", label: "Bulk Orders" },
            { num: "Pan-India", label: "Supply" },
            { num: "100%", label: "Quality Assured" },
          ].map((s) => (
            <div key={s.label} style={statItem}>
              <div style={statNum}>{s.num}</div>
              <div style={statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={mainSection}>
        <div style={gridStyle}>
          {products.map((item) => (
            <div
              key={item.num}
              style={cardStyle}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(62,173,114,0.4)";
                e.currentTarget.style.background = "rgba(46,125,82,0.06)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(184,134,11,0.2)";
                e.currentTarget.style.background = "#1A1E1B";
              }}
            >
              <span style={cardNum}>{item.num}</span>
              <h3 style={cardName}>{item.name}</h3>
              <p style={cardDesc}>{item.desc}</p>
              <div style={tagRow}>
                {item.tags.map((tag) => (
                  <span key={tag} style={tagStyle}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={ctaBanner}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "32px", color: "#fff", marginBottom: "10px" }}>
          Need a Bulk Quote?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", marginBottom: "28px" }}>
          Contact us today for pricing, availability, and delivery timelines.
        </p>
        <Link to="/contact">
          <button style={ctaBtn}>Contact Us Now</button>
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
  padding: "120px 48px 60px",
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
  fontSize: "clamp(32px, 4vw, 52px)",
  lineHeight: "1.15",
  marginBottom: "20px",
};

const heroSub = {
  fontSize: "15px",
  color: "#9A9688",
  maxWidth: "560px",
  margin: "0 auto 40px",
  lineHeight: "1.7",
};

const statsStrip = {
  display: "flex",
  justifyContent: "center",
  gap: "0px",
  flexWrap: "wrap",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  overflow: "hidden",
  maxWidth: "640px",
  margin: "0 auto",
};

const statItem = {
  flex: "1 1 140px",
  padding: "20px",
  textAlign: "center",
  borderRight: "1px solid rgba(184,134,11,0.2)",
  background: "#1A1E1B",
};

const statNum = {
  fontFamily: "Georgia, serif",
  fontSize: "24px",
  color: "#B8860B",
  marginBottom: "4px",
};

const statLabel = {
  fontSize: "10px",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#9A9688",
};

const mainSection = {
  maxWidth: "1060px",
  margin: "0 auto",
  padding: "80px 48px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "16px",
};

const cardStyle = {
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  padding: "28px 24px",
  position: "relative",
  transition: "border-color 0.2s, background 0.2s",
  cursor: "default",
};

const cardNum = {
  position: "absolute",
  top: "16px",
  right: "20px",
  fontFamily: "Georgia, serif",
  fontSize: "36px",
  color: "rgba(184,134,11,0.12)",
  lineHeight: 1,
};

const cardName = {
  fontSize: "18px",
  fontWeight: "500",
  color: "#F0EDE5",
  marginBottom: "10px",
  fontFamily: "Georgia, serif",
};

const cardDesc = {
  fontSize: "13px",
  color: "#9A9688",
  lineHeight: "1.7",
  marginBottom: "20px",
};

const tagRow = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
};

const tagStyle = {
  fontSize: "10px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#3EAD72",
  background: "rgba(62,173,114,0.1)",
  border: "1px solid rgba(62,173,114,0.2)",
  borderRadius: "2px",
  padding: "3px 8px",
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