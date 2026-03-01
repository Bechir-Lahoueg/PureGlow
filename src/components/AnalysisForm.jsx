import { useState } from 'react';

const steps = ["welcome", "name", "age", "genre", "feeling", "result"];

const ageOptions = [
  { label: "Ados et 20 ans", value: "20" },
  { label: "30 ans", value: "30" },
  { label: "40 ans", value: "40" },
  { label: "50 ans ou plus", value: "50" },
];

const skinProfiles = {
  seche: {
    label: "Vous avez la peau sèche",
    color: "#e8d5c4",
    accent: "#c4956a",
    description:
      "Les démangeaisons, les tiraillements et la sécheresse : nous connaissons votre problème ! Votre peau a besoin d'une routine profondément nourrissante et hydratante.",
    skinType: "seche",
  },
  normale: {
    label: "Vous avez une peau normale",
    color: "#c8dfc8",
    accent: "#5a8a5a",
    description:
      "Votre peau est équilibrée… tout comme vous ! Même si votre peau ne connaît pas de problèmes majeurs, elle mérite des soins exceptionnels.",
    skinType: "normale",
  },
  mixte: {
    label: "Vous avez une peau de type mixte",
    color: "#c8d8e8",
    accent: "#4a7a9b",
    description:
      "Votre zone T est grasse, tandis que le reste de votre visage est soit normal, soit sec.",
    skinType: "mixte",
  },
  grasse: {
    label: "Vous avez la peau grasse",
    color: "#e8c8d8",
    accent: "#9b4a6a",
    description:
      "Votre peau produit un excès de sébum ! Votre peau veut une routine qui réduit le sébum pour lui apporter équilibre et clarté.",
    skinType: "grasse",
  },
};

const feelingOptions = [
  { text: "Sensation sèche et squameuse, parfois irritée", key: "seche" },
  { text: "C'est la même sensation que le matin, super !", key: "normale" },
  { text: "Joues sèches, mais nez et front brillants", key: "mixte" },
  { text: "Ma peau brille sur l'ensemble du visage tout au long de la journée", key: "grasse" },
];

const AnalysisForm = ({ skinType, onSubmit, onBack }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [genre, setGenre] = useState("");
  const [feeling, setFeeling] = useState("");
  const [animating, setAnimating] = useState(false);

  const current = steps[step];

  const animate = (fn) => {
    setAnimating(true);
    setTimeout(() => { fn(); setAnimating(false); }, 280);
  };

  const goNext = () => animate(() => setStep((s) => Math.min(s + 1, steps.length - 1)));
  const goBack = () => {
    if (step === 0) { onBack(); return; }
    animate(() => setStep((s) => s - 1));
  };

  const detectedSkinType = feeling ? feelingOptions.find(o => o.key === feeling)?.key : skinType;

  const handleFinish = () => {
    const resolved = detectedSkinType || 'normale';
    onSubmit({
      skinType: resolved,
      name,
      age,
      genre,
      acne: resolved === 'grasse' || resolved === 'mixte',
      redness: resolved === 'seche' || resolved === 'sensible',
      pigmentation: false,
      wrinkles: age === '50',
      sunSensitivity: 'moyenne',
    });
  };

  const skin = feeling ? skinProfiles[feeling] : null;

  return (
    <div style={styles.page}>
      <div style={{
        ...styles.card,
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(10px)" : "translateY(0)",
        transition: "opacity 0.28s, transform 0.28s",
      }}>

        {/* Progress bar */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "2rem" }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              height: "3px", flex: 1, borderRadius: "2px",
              background: i <= step ? palette.accent : "#e8d8c8",
              transition: "background 0.3s",
            }} />
          ))}
        </div>

        {/* Back arrow (all steps except welcome) */}
        {step > 0 && (
          <button onClick={goBack} style={{
            background: "none", border: "none", color: palette.accent,
            cursor: "pointer", fontSize: "1.4rem", padding: "0 0 0.5rem",
            fontFamily: "inherit",
          }}>←</button>
        )}

        {/* ─── WELCOME ─── */}
        {current === "welcome" && (
          <div style={styles.center}>
            <p style={styles.subtitle}>✨ En 5 minutes seulement</p>
            <h1 style={styles.heading}>
              Quel serait le meilleur programme de soins pour votre type de peau&nbsp;?
            </h1>
            <button style={styles.primaryBtn} onClick={goNext}>
              Commencer
            </button>
          </div>
        )}

        {/* ─── NAME ─── */}
        {current === "name" && (
          <div style={styles.center}>
            <p style={styles.question}>Avant de commencer…</p>
            <h2 style={styles.heading}>Quel est ton nom&nbsp;?</h2>
            <input
              style={styles.input}
              type="text"
              placeholder="Ton prénom ici"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && name.trim() && goNext()}
            />
            <div style={styles.navRow}>
              <button style={styles.ghostBtn} onClick={goBack}>‹</button>
              <button
                style={{ ...styles.primaryBtn, opacity: name.trim() ? 1 : 0.4 }}
                disabled={!name.trim()}
                onClick={goNext}
              >
                Continuer
              </button>
            </div>
          </div>
        )}

        {/* ─── AGE ─── */}
        {current === "age" && (
          <div style={styles.center}>
            <p style={styles.question}>Ravi de vous rencontrer, {name || "…"}&nbsp;!</p>
            <h2 style={styles.heading}>Quel est ton âge&nbsp;?</h2>
            <div style={styles.optionList}>
              {ageOptions.map((opt) => (
                <button
                  key={opt.value}
                  style={{ ...styles.optionBtn, ...(age === opt.value ? styles.optionBtnActive : {}) }}
                  onClick={() => setAge(opt.value)}
                >
                  <span style={styles.radio}>{age === opt.value ? "●" : "○"}</span>
                  {opt.label}
                </button>
              ))}
            </div>
            <div style={styles.navRow}>
              <button style={styles.ghostBtn} onClick={goBack}>‹</button>
              <button
                style={{ ...styles.primaryBtn, opacity: age ? 1 : 0.4 }}
                disabled={!age}
                onClick={goNext}
              >
                Continuer
              </button>
            </div>
          </div>
        )}

        {/* ─── GENRE ─── */}
        {current === "genre" && (
          <div style={styles.center}>
            <h2 style={{ ...styles.heading, textAlign: "center" }}>Genre</h2>
            <div style={{ display: "flex", gap: "1rem", width: "100%", marginTop: "0.5rem" }}>
              {["Femme", "Homme"].map((opt) => {
                const sel = genre === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setGenre(opt)}
                    style={{
                      flex: 1, padding: "1rem", borderRadius: "14px",
                      border: sel ? `2px solid ${palette.accent}` : "2px solid #e8d8c8",
                      background: sel ? `linear-gradient(135deg, #fdf0e4, #f8e4cc)` : "rgba(255,255,255,0.7)",
                      color: sel ? "#3a2a1a" : "#6a5a4a",
                      fontSize: "1rem", cursor: "pointer", fontFamily: "inherit",
                      fontWeight: sel ? "700" : "400",
                      transition: "all 0.2s",
                      boxShadow: sel ? `0 4px 16px ${palette.accent}40` : "none",
                    }}
                  >
                    {opt === "Femme" ? "👩 Femme" : "👨 Homme"}
                  </button>
                );
              })}
            </div>
            <button
              style={{ ...styles.primaryBtn, width: "100%", marginTop: "1.5rem", opacity: genre ? 1 : 0.4 }}
              disabled={!genre}
              onClick={goNext}
            >
              Continuer →
            </button>
          </div>
        )}

        {/* ─── FEELING ─── */}
        {current === "feeling" && (
          <div>
            <h2 style={{ ...styles.heading, textAlign: "center", fontStyle: "italic", marginBottom: "1.5rem" }}>
              Comment se sent votre peau en fin de journée&nbsp;?
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {feelingOptions.map((opt) => {
                const sel = feeling === opt.key;
                const profile = skinProfiles[opt.key];
                return (
                  <button
                    key={opt.key}
                    onClick={() => setFeeling(opt.key)}
                    style={{
                      padding: "1rem 1.25rem", borderRadius: "14px",
                      border: sel ? `2px solid ${profile.accent}` : "2px solid #e8d8c8",
                      background: sel
                        ? `linear-gradient(135deg, ${profile.color}80, ${profile.color})`
                        : "rgba(255,255,255,0.7)",
                      color: sel ? "#3a2a1a" : "#6a5a4a",
                      fontSize: "1rem", textAlign: "left", cursor: "pointer",
                      fontFamily: "inherit", transition: "all 0.2s",
                      display: "flex", flexDirection: "column", gap: "0.5rem",
                      boxShadow: sel ? `0 4px 16px ${profile.accent}40` : "none",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{
                        width: "20px", height: "20px", borderRadius: "50%", flexShrink: 0,
                        border: sel ? `2px solid ${profile.accent}` : "2px solid #ccc",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: sel ? profile.accent : "transparent",
                      }}>
                        {sel && <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "white" }} />}
                      </span>
                      <span style={{ fontWeight: sel ? "600" : "400" }}>{opt.text}</span>
                    </div>
                    {sel && (
                      <div style={{
                        marginLeft: "2rem", padding: "0.75rem", borderRadius: "10px",
                        background: "rgba(255,255,255,0.8)",
                        border: `1px solid ${profile.accent}40`,
                      }}>
                        <div style={{
                          background: "#faed7d", borderRadius: "5px",
                          padding: "0.2rem 0.5rem", fontSize: "0.8rem", fontWeight: "700",
                          color: "#3a2a1a", display: "inline-block", marginBottom: "0.4rem",
                        }}>
                          {profile.label}
                        </div>
                        <p style={{ fontSize: "0.78rem", color: "#555", lineHeight: 1.6, margin: 0 }}>
                          {profile.description}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            <button
              onClick={goNext}
              disabled={!feeling}
              style={{
                marginTop: "1.5rem", width: "100%", padding: "1rem",
                background: feeling ? `linear-gradient(135deg, ${palette.accent}, #a87550)` : "#e8d8c8",
                color: feeling ? "white" : "#aaa",
                border: "none", borderRadius: "14px", fontSize: "1rem",
                fontFamily: "inherit", letterSpacing: "0.05em",
                cursor: feeling ? "pointer" : "not-allowed",
                transition: "all 0.2s", fontWeight: "600",
              }}
            >
              Continuer →
            </button>
          </div>
        )}

        {/* ─── RESULT (merci) ─── */}
        {current === "result" && (
          <div style={styles.center}>
            {skin && (
              <div style={{
                width: "70px", height: "70px", borderRadius: "50%",
                background: `linear-gradient(135deg, ${skin.color}, ${skin.accent})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "2rem",
              }}>✨</div>
            )}
            <h2 style={styles.heading}>Merci,&nbsp;{name}&nbsp;!</h2>
            {skin && (
              <div style={{
                background: skin.color + "60", borderRadius: "16px", padding: "1rem 1.25rem",
                border: `1.5px solid ${skin.accent}50`, width: "100%",
              }}>
                <div style={{
                  background: "#faed7d", borderRadius: "6px",
                  padding: "0.25rem 0.6rem", fontSize: "0.85rem", fontWeight: "700",
                  color: "#3a2a1a", display: "inline-block", marginBottom: "0.5rem",
                }}>
                  {skin.label}
                </div>
                <p style={{ fontSize: "0.88rem", color: "#555", lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>
                  {skin.description}
                </p>
              </div>
            )}
            {!skin && (
              <p style={styles.subtitle}>
                Votre programme de soins personnalisé est en cours de préparation…
              </p>
            )}
            <button style={styles.primaryBtn} onClick={handleFinish}>
              ✨ Voir ma recommandation
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default AnalysisForm;

const palette = {
  bg: "#fdf6f0",
  card: "#ffffff",
  accent: "#c4856a",
  accentLight: "#f5e6dc",
  text: "#2c1a0e",
  muted: "#9b7b6a",
  border: "#e8d5c8",
};

const styles = {
  page: {
    minHeight: "100vh",
    background: `linear-gradient(135deg, ${palette.bg} 0%, #f0ebe6 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Georgia', serif",
    padding: "24px",
  },
  card: {
    background: palette.card,
    borderRadius: "24px",
    boxShadow: "0 8px 40px rgba(196,133,106,0.15)",
    padding: "48px 40px 36px",
    maxWidth: "480px",
    width: "100%",
    position: "relative",
  },
  center: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
    textAlign: "center",
  },
  heading: {
    fontSize: "1.6rem",
    color: palette.text,
    margin: 0,
    lineHeight: 1.35,
    fontWeight: 700,
  },
  subtitle: {
    fontSize: "1rem",
    color: palette.muted,
    margin: 0,
    fontStyle: "italic",
  },
  question: {
    fontSize: "0.85rem",
    color: palette.accent,
    margin: 0,
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontFamily: "sans-serif",
  },
  primaryBtn: {
    background: palette.accent,
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "14px 36px",
    fontSize: "1rem",
    fontFamily: "'Georgia', serif",
    cursor: "pointer",
    letterSpacing: "0.02em",
    transition: "transform 0.15s, box-shadow 0.15s",
    boxShadow: "0 4px 16px rgba(196,133,106,0.35)",
  },
  ghostBtn: {
    background: "transparent",
    color: palette.muted,
    border: `1.5px solid ${palette.border}`,
    borderRadius: "10px",
    padding: "10px 22px",
    fontSize: "1rem",
    cursor: "pointer",
    fontFamily: "sans-serif",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    border: `1.5px solid ${palette.border}`,
    borderRadius: "12px",
    padding: "14px 18px",
    fontSize: "1rem",
    color: palette.text,
    outline: "none",
    fontFamily: "'Georgia', serif",
    background: palette.accentLight,
  },
  navRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginTop: "8px",
  },
  optionList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "100%",
  },
  optionBtn: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: palette.accentLight,
    border: `1.5px solid ${palette.border}`,
    borderRadius: "12px",
    padding: "13px 18px",
    fontSize: "0.97rem",
    color: palette.text,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
    textAlign: "left",
    transition: "border-color 0.15s",
  },
  optionBtnActive: {
    borderColor: palette.accent,
    background: "#fde8dc",
  },
  radio: {
    fontSize: "1.1rem",
    color: palette.accent,
  },
  dots: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginTop: "32px",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: palette.border,
    display: "inline-block",
  },
  dotActive: {
    background: palette.accent,
    transform: "scale(1.3)",
  },
  emoji: {
    fontSize: "3rem",
  },
};

