import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "/logo.jpeg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isMobile = window.innerWidth <= 768;

  return (
    <nav
      style={{
        ...navStyle,
        padding: isMobile ? "14px 20px" : "14px 48px",
      }}
    >

      <Link to="/" style={logoContainer}>
        <img
          src={logo}
          alt="Ishanya Industries Logo"
          style={logoStyle}
        />

        <p style={brandName}>Ishanya Industries</p>
      </Link>

      {isMobile && (
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={hamburgerBtn}
        >
          <span style={hamburgerLine}></span>
          <span style={hamburgerLine}></span>
          <span style={hamburgerLine}></span>
        </button>
      )}

      <div
        style={{
          ...linksWrapper,

          ...(isMobile
            ? {
                width: "100%",
                flexDirection: "column",
                alignItems: "flex-start",
                display: menuOpen ? "flex" : "none",
                paddingTop: "20px",
                gap: "12px",
              }
            : {}),
        }}
      >
        {navLinks.map((link) => {
          const isActive = location.pathname === link.to;

          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{
                ...linkStyle,
                color: isActive ? "#3EAD72" : "#9A9688",
                borderBottom: isActive
                  ? "1px solid #3EAD72"
                  : "1px solid transparent",
              }}
            >
              {link.label}
            </Link>
          );
        })}

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          <button style={ctaBtn}>Get a Quote</button>
        </Link>
      </div>

    </nav>
  );
}


const navStyle = {
  position: "sticky",
  top: 0,
  zIndex: 100,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  background: "rgba(13,15,14,0.95)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(184,134,11,0.2)",
};

const logoContainer = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  textDecoration: "none",
};

const logoStyle = {
  height: "42px",
  width: "42px",
  objectFit: "cover",
  borderRadius: "4px",
  border: "1px solid rgba(184,134,11,0.3)",
};

const brandName = {
  margin: 0,
  fontSize: "16px",
  fontFamily: "Georgia, serif",
  color: "#B8860B",
};

const linksWrapper = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
};

const linkStyle = {
  padding: "10px 14px",
  fontSize: "13px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  textDecoration: "none",
  borderRadius: "2px",
  transition: "0.2s",
};

const ctaBtn = {
  background: "#B8860B",
  color: "#0D0F0E",
  border: "none",
  padding: "10px 20px",
  fontSize: "12px",
  fontWeight: "600",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  borderRadius: "2px",
  cursor: "pointer",
};

const hamburgerBtn = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "5px",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: "4px",
};

const hamburgerLine = {
  width: "24px",
  height: "2px",
  background: "#B8860B",
  borderRadius: "2px",
};