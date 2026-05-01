import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5" }}>

      <section style={heroStyle}>
        <div style={overlayStyle}>
          <p style={eyebrowStyle}>⬛ Industrial Raw Materials Supplier</p>
          <h1 style={headingStyle}>
            Supplying Strength to Industry,{" "}
            <span style={{ color: "#3EAD72" }}>Nationwide</span>
          </h1>
          <p style={paraStyle}>
            Ishanya Industries is a leading supplier of high-quality industrial raw materials
            including Briquettes, Calcium Fluoride, Graphite, Ferrous Materials, Bentonite, and more.
            Reliable products, competitive pricing, and timely supply — Pan-India.
          </p>
          <p style={taglineStyle}>
            Bulk Orders Accepted &nbsp;|&nbsp; Fast Delivery &nbsp;|&nbsp; Trusted by Industries
          </p>
          <div style={{ marginTop: "28px", display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/contact">
              <button style={btnPrimaryStyle}>Contact Us</button>
            </Link>
            <Link to="/products">
              <button style={btnSecondaryStyle}>View Products</button>
            </Link>
          </div>
        </div>
      </section>

      <div style={clientStripStyle}>
        <span style={stripLabelStyle}>Trusted by</span>
        <div style={stripDivider} />
        <span style={clientNameStyle}>Tata Steel</span>
        <span style={clientNameStyle}>Jindal Steel</span>
        <span style={clientNameStyle}>Hisar Industries</span>
      </div>

      <section style={sectionStyle}>
        <p style={sectionTagStyle}>Who We Are</p>
        <h2 style={sectionHeadingStyle}>Built on Quality, Driven by Reliability</h2>
        <p style={contentStyle}>
          At Ishanya Industries, we specialize in supplying premium-grade raw materials
          essential for various industrial applications. With a strong focus on quality,
          consistency, and customer satisfaction, we have built long-term relationships
          with clients across multiple sectors.
        </p>
        <p style={{ ...contentStyle, marginTop: "14px" }}>
          Our streamlined logistics and supply chain ensure that every order is delivered
          on time, helping businesses maintain uninterrupted operations.
        </p>

        <div style={pillarsGrid}>
          {[
            { title: "Competitive Pricing", desc: "Bulk order discounts with transparent, no-hidden-cost pricing." },
            { title: "Streamlined Logistics", desc: "End-to-end supply chain for timely, uninterrupted delivery." },
            { title: "Long-Term Partnerships", desc: "Decades of trust built with manufacturing and steel sector clients." },
          ].map((p) => (
            <div key={p.title} style={pillarCard}>
              <div style={pillarDot} />
              <div>
                <strong style={{ color: "#F0EDE5", fontSize: "15px" }}>{p.title}</strong>
                <p style={{ color: "#9A9688", fontSize: "13px", marginTop: "4px", lineHeight: "1.6" }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={productsSectionStyle}>
        <p style={sectionTagStyle}>Our Products</p>
        <h2 style={sectionHeadingStyle}>Key Raw Materials</h2>
        <p style={{ ...contentStyle, marginBottom: "40px" }}>
          Industry-grade materials sourced and supplied with rigorous quality standards.
        </p>

        <div style={cardContainerStyle}>
          {[
            { num: "01", name: "Briquettes", desc: "High-density fuel for steel furnaces and industrial heating." },
            { num: "02", name: "Calcium Fluoride", desc: "Premium fluorspar for steel flux and chemical manufacturing." },
            { num: "03", name: "Graphite", desc: "Industrial-grade for electrodes, lubricants, and refractories." },
            { num: "04", name: "Ferrous Materials", desc: "Scrap and processed ferrous for steel melting plants." },
            { num: "05", name: "Bentonite", desc: "Natural sodium bentonite for foundry, drilling, and pelletization." },
            { num: "06", name: "DVM", desc: "Dolomite and value minerals for metallurgical industrial use." },
          ].map((item) => (
            <div key={item.name} style={productCardStyle}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(62,173,114,0.4)";
                e.currentTarget.style.background = "rgba(46,125,82,0.06)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(184,134,11,0.2)";
                e.currentTarget.style.background = "#151916";
              }}
            >
              <span style={productNumStyle}>{item.num}</span>
              <h3 style={productNameStyle}>{item.name}</h3>
              <p style={productDescStyle}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={ctaBannerStyle}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "34px", color: "#fff", marginBottom: "10px" }}>
          Ready to Place a Bulk Order?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", marginBottom: "28px" }}>
          Reach out today for competitive quotes, fast turnaround, and dedicated support.
        </p>
        <Link to="/contact">
          <button style={ctaBtnStyle}>Contact Us Now</button>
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


const heroStyle = {
  minHeight: "90vh",
  width: "100%",
  backgroundImage: "url('/steel.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
};

const overlayStyle = {
  background: "rgba(0,0,0,0.72)",
  padding: "52px 48px",
  borderRadius: "6px",
  textAlign: "center",
  color: "white",
  maxWidth: "820px",
  margin: "0 auto",
  border: "1px solid rgba(184,134,11,0.2)",
};

const eyebrowStyle = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "16px",
};

const headingStyle = {
  fontSize: "clamp(32px, 4vw, 52px)",
  fontFamily: "Georgia, serif",
  maxWidth: "700px",
  lineHeight: "1.15",
  margin: "0 auto",
};

const paraStyle = {
  maxWidth: "640px",
  marginTop: "20px",
  lineHeight: "1.75",
  color: "rgba(240,237,229,0.75)",
  fontSize: "15px",
  margin: "16px auto 0",
};

const taglineStyle = {
  marginTop: "20px",
  color: "#3EAD72",
  fontSize: "13px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};

const btnPrimaryStyle = {
  padding: "13px 28px",
  border: "none",
  background: "#B8860B",
  color: "#0D0F0E",
  cursor: "pointer",
  borderRadius: "2px",
  fontSize: "13px",
  fontWeight: "500",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};

const btnSecondaryStyle = {
  padding: "13px 28px",
  border: "1px solid rgba(240,237,229,0.25)",
  background: "transparent",
  color: "#F0EDE5",
  cursor: "pointer",
  borderRadius: "2px",
  fontSize: "13px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};

const clientStripStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "32px",
  flexWrap: "wrap",
  padding: "20px 48px",
  background: "#1A1E1B",
  borderTop: "1px solid rgba(184,134,11,0.2)",
  borderBottom: "1px solid rgba(184,134,11,0.2)",
};

const stripLabelStyle = {
  fontSize: "11px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#9A9688",
};

const stripDivider = {
  width: "1px",
  height: "24px",
  background: "rgba(184,134,11,0.25)",
};

const clientNameStyle = {
  fontSize: "14px",
  fontWeight: "500",
  color: "rgba(240,237,229,0.7)",
  letterSpacing: "0.04em",
};

const sectionStyle = {
  padding: "80px 48px",
  maxWidth: "960px",
  margin: "0 auto",
  textAlign: "center",
};

const sectionTagStyle = {
  fontSize: "11px",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#B8860B",
  marginBottom: "12px",
};

const sectionHeadingStyle = {
  fontFamily: "Georgia, serif",
  fontSize: "clamp(26px, 3vw, 38px)",
  color: "#F0EDE5",
  marginBottom: "16px",
};

const contentStyle = {
  maxWidth: "680px",
  margin: "0 auto",
  lineHeight: "1.8",
  color: "#9A9688",
  fontSize: "15px",
};

const pillarsGrid = {
  display: "flex",
  gap: "20px",
  marginTop: "40px",
  flexWrap: "wrap",
  justifyContent: "center",
};

const pillarCard = {
  display: "flex",
  gap: "12px",
  alignItems: "flex-start",
  background: "#1A1E1B",
  border: "1px solid rgba(184,134,11,0.18)",
  borderRadius: "4px",
  padding: "20px",
  maxWidth: "260px",
  textAlign: "left",
};

const pillarDot = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  background: "#3EAD72",
  marginTop: "7px",
  flexShrink: 0,
};

const productsSectionStyle = {
  background: "#1A1E1B",
  borderTop: "1px solid rgba(184,134,11,0.2)",
  borderBottom: "1px solid rgba(184,134,11,0.2)",
  padding: "80px 48px",
  textAlign: "center",
};

const cardContainerStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "0px",
  flexWrap: "wrap",
  maxWidth: "960px",
  margin: "0 auto",
  border: "1px solid rgba(184,134,11,0.2)",
  borderRadius: "4px",
  overflow: "hidden",
};

const productCardStyle = {
  padding: "28px 24px",
  background: "#151916",
  border: "1px solid rgba(184,134,11,0.2)",
  width: "290px",
  textAlign: "left",
  position: "relative",
  cursor: "default",
  transition: "border-color 0.2s, background 0.2s",
};

const productNumStyle = {
  fontFamily: "Georgia, serif",
  fontSize: "36px",
  color: "rgba(184,134,11,0.12)",
  position: "absolute",
  top: "12px",
  right: "16px",
  lineHeight: "1",
};

const productNameStyle = {
  fontSize: "17px",
  fontWeight: "500",
  color: "#F0EDE5",
  marginBottom: "8px",
};

const productDescStyle = {
  fontSize: "13px",
  color: "#9A9688",
  lineHeight: "1.6",
  margin: 0,
};

const ctaBannerStyle = {
  background: "#2E7D52",
  padding: "72px 48px",
  textAlign: "center",
};

const ctaBtnStyle = {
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