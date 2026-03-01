import { useState } from "react";
import logo from "../assets/logo.png";
import imgSeche from "../assets/seche.jpeg";
import imgNormale from "../assets/peau normal.jpeg";
import imgMixte from "../assets/paux mixt.jpeg";
import imgGrasse from "../assets/pau grasse.jpeg";
import imgSensible from "../assets/peau sensible.png";

const skinTypes = [
  { id: "seche",    label: "Peau Sèche",    image: imgSeche,    color: "#f4c5a8" },
  { id: "normale",  label: "Peau Normale",  image: imgNormale,  color: "#b8ddb8" },
  { id: "mixte",    label: "Peau Mixte",    image: imgMixte,    color: "#c5d5ea" },
  { id: "grasse",   label: "Peau Grasse",   image: imgGrasse,   color: "#a8c5da" },
  { id: "sensible", label: "Peau Sensible", image: imgSensible, color: "#e8b4c8" },
];

const Hero = ({ onAnalyzeClick }) => {
  const [selected, setSelected] = useState(null);

  const handleStart = () => {
    if (selected) onAnalyzeClick(selected);
  };

  return (
    <section id="accueil" style={{ position: "relative", overflow: "hidden" }}>
      {/* Decorative blobs */}
      <div style={{
        position: "absolute", top: -80, right: -80, width: 300, height: 300,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(244,197,168,0.3), transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -60, left: -60, width: 250, height: 250,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(232,180,200,0.25), transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Hero Banner */}
      <div style={{
        margin: "32px auto 0", maxWidth: 560,
        background: "white", borderRadius: 20,
        boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
        overflow: "visible", position: "relative",
      }}>
        <div style={{
          padding: "24px 32px 32px",
          background: "linear-gradient(135deg, #fff5f0 0%, #fff0f5 100%)",
          textAlign: "center",
          borderRadius: 20,
          overflow: "visible",
        }}>
          <div style={{ marginBottom: 12, fontSize: 13, letterSpacing: 3, color: "#c8a0b0", textTransform: "uppercase" }}>
            ✦ skincare ✦
          </div>
          <img
            src={logo}
            alt="PureGlow"
            style={{ width: 380, height: 380, objectFit: "contain", margin: "-60px auto -40px", display: "block", position: "relative", zIndex: 2 }}
          />
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
            {["✦", "✦", "✦"].map((s, i) => (
              <span key={i} style={{ color: "#e8c4a8", fontSize: 10 }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Subtitle */}
      <p style={{
        textAlign: "center", color: "#8a7a82", fontSize: 15,
        margin: "28px 24px 8px", lineHeight: 1.6,
        fontStyle: "italic",
      }}>
        Découvrez les soins adaptés à votre type de peau.
      </p>

      {/* Skin type selector */}
      <div style={{
        display: "flex", justifyContent: "center", flexWrap: "wrap",
        gap: 20, margin: "32px 24px",
      }}>
        {skinTypes.map((type) => {
          const isSelected = selected === type.id;
          return (
            <button
              key={type.id}
              onClick={() => setSelected(type.id)}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                gap: 10, background: "none", border: "none", cursor: "pointer",
                transition: "transform 0.2s",
                transform: isSelected ? "translateY(-6px)" : "translateY(0)",
              }}
            >
              <div style={{
                width: 110, height: 110, borderRadius: "50%",
                border: isSelected ? `3px solid ${type.color}` : "2.5px solid #e0d0d8",
                boxShadow: isSelected
                  ? `0 8px 24px ${type.color}88`
                  : "0 2px 12px rgba(0,0,0,0.06)",
                transition: "all 0.25s ease",
                overflow: "hidden",
                flexShrink: 0,
              }}>
                <img
                  src={type.image}
                  alt={type.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    filter: isSelected ? "none" : "grayscale(30%) brightness(1.05)",
                    transition: "filter 0.25s ease",
                  }}
                />
              </div>
              <span style={{
                fontSize: 12, color: isSelected ? "#4a2a3a" : "#9a8a92",
                fontWeight: isSelected ? 700 : 400,
                letterSpacing: 0.5, textAlign: "center",
                fontFamily: "'Georgia', serif",
                maxWidth: 80,
              }}>
                {type.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* CTA Button */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <button
          onClick={handleStart}
          style={{
            padding: "16px 52px",
            background: selected
              ? "linear-gradient(135deg, #e8927a, #d4748a)"
              : "white",
            color: selected ? "white" : "#c0b0b8",
            border: selected ? "none" : "2px solid #e0d0d8",
            borderRadius: 50, fontSize: 16,
            fontFamily: "'Georgia', serif", fontStyle: "italic",
            fontWeight: 600, cursor: selected ? "pointer" : "default",
            boxShadow: selected ? "0 8px 32px rgba(232,146,122,0.4)" : "none",
            transition: "all 0.3s ease",
            letterSpacing: 1,
          }}
        >
          Je Commence
        </button>
        {!selected && (
          <p style={{ fontSize: 12, color: "#c0b0b8", marginTop: 10, fontStyle: "italic" }}>
            Sélectionnez votre type de peau
          </p>
        )}
      </div>
    </section>
  );
};

export default Hero;
