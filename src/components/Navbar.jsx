import { useState } from "react";
import logo from "../assets/logo.png";

const menuLinks = [
  { label: "Accueil",           href: "#accueil" },
  { label: "Comment ça marche", href: "#comment-ca-marche" },
  { label: "Avantages",         href: "#avantages" },
  { label: "Témoignages",       href: "#temoignages" },
];

const Navbar = ({ onAnalyzeClick, onGoHome }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogoClick = () => {
    onGoHome();
    setMenuOpen(false);
  };

  const handleLinkClick = (href) => {
    onGoHome();
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  return (
    <>
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", height: 64, borderBottom: "1px solid rgba(0,0,0,0.06)",
        backdropFilter: "blur(8px)", background: "rgba(255,255,255,0.7)",
        position: "sticky", top: 0, zIndex: 100, overflow: "visible",
      }}>

        {/* Left: hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          style={{ background: "none", border: "none", cursor: "pointer",
            fontSize: 22, color: "#4a3a42", padding: 4, lineHeight: 1 }}
          aria-label="Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Center: logo — click goes home */}
        <img
          src={logo}
          alt="PureGlow"
          onClick={handleLogoClick}
          style={{ height: 110, objectFit: "contain", position: "relative",
            zIndex: 11, cursor: "pointer" }}
        />

        {/* Right: static login (no action) */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "white", border: "1.5px solid #e0d0d8",
          borderRadius: 24, padding: "6px 14px",
          fontSize: 13, color: "#5a4a52", fontFamily: "inherit",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          userSelect: "none",
        }}>
          <span style={{ fontSize: 16 }}>👤</span> Se connecter
        </div>
      </nav>

      {/* Dropdown menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed", top: 64, left: 0, right: 0,
            background: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            zIndex: 99,
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
            padding: "8px 0",
          }}
        >
          {menuLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleLinkClick(link.href)}
              style={{
                display: "block", width: "100%",
                textAlign: "left", padding: "14px 28px",
                background: "none", border: "none",
                borderBottom: "1px solid rgba(0,0,0,0.04)",
                fontSize: 15, color: "#3a2a32",
                fontFamily: "'Georgia', serif",
                cursor: "pointer", letterSpacing: "0.02em",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#fdf0ea")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navbar;
