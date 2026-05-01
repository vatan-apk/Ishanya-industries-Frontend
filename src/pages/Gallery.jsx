import { Link } from "react-router-dom";

const images = [
  { src: "https://www.eastcarb.com/wp-content/uploads/2024/10/What-is-Graphite-Powder.png", name: "Graphite Powder", tag: "Graphite" },
  { src: "https://www.shreeram.net/img/products/prd4.jpg", name: "Ferrous Material", tag: "Ferrous" },
  { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDiJ8aGndhLYLFsCE_T6IBj3f7tT54G8ZM4g&s", name: "Bentonite", tag: "Bentonite" },
  { src: "https://image.made-in-china.com/202f0j00kRyMeCFnwTcB/Factory-Direct-Sales-of-Fluorite-Powder-Calcium-Fluoride-Powder-CaF2.webp", name: "Calcium Fluoride (CaF2)", tag: "CaF2" },
];

export default function Gallery() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0D0F0E", color: "#F0EDE5", minHeight: "100vh" }}>

      <section style={{ background: "linear-gradient(160deg,#0D0F0E,#111510)", padding: "120px 48px 60px", textAlign: "center", borderBottom: "1px solid rgba(184,134,11,0.2)" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#B8860B", marginBottom: "16px" }}>Our Gallery</p>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(32px,4vw,50px)", marginBottom: "16px" }}>
          Products in <span style={{ color: "#3EAD72" }}>Action</span>
        </h1>
        <p style={{ fontSize: "15px", color: "#9A9688", maxWidth: "480px", margin: "0 auto", lineHeight: "1.7" }}>
          A visual showcase of the high-grade industrial raw materials we supply across India.
        </p>
      </section>

      <section style={{ maxWidth: "1060px", margin: "0 auto", padding: "72px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {images.map((item, i) => (
            <div key={i} style={{ background: "#1A1E1B", border: "1px solid rgba(184,134,11,0.2)", borderRadius: "4px", overflow: "hidden", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(62,173,114,0.4)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(184,134,11,0.2)"}
            >
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src={item.src} alt={item.name} style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }} />
                <span style={{ position: "absolute", top: "12px", left: "12px", fontSize: "10px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#3EAD72", background: "rgba(13,15,14,0.85)", border: "1px solid rgba(62,173,114,0.3)", borderRadius: "2px", padding: "3px 8px" }}>{item.tag}</span>
              </div>
              <div style={{ padding: "16px 18px" }}>
                <p style={{ fontSize: "15px", fontWeight: "500", color: "#F0EDE5", margin: 0 }}>{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#2E7D52", padding: "72px 48px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "30px", color: "#fff", marginBottom: "10px" }}>Interested in Our Products?</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", marginBottom: "24px" }}>Contact us for bulk orders, pricing, and delivery details.</p>
        <Link to="/contact"><button style={{ background: "#fff", color: "#0D0F0E", border: "none", padding: "13px 28px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: "2px", cursor: "pointer" }}>Contact Us</button></Link>
      </section>

      <footer style={{ background: "#151916", borderTop: "1px solid rgba(184,134,11,0.2)", padding: "36px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <p style={{ fontSize: "18px", color: "#B8860B", fontFamily: "Georgia, serif" }}>Ishanya Industries</p>
          <p style={{ fontSize: "13px", color: "#9A9688", marginTop: "4px" }}>Trusted Industrial Raw Materials Supplier — India</p>
        </div>
        <p style={{ fontSize: "13px", color: "#9A9688" }}>Bulk Orders | Fast Delivery | Pan-India Supply</p>
      </footer>

    </div>
  );
}