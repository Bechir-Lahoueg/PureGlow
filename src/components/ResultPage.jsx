import { motion } from 'framer-motion';

const ACCENT   = '#c4856a';
const BG_PAGE  = '#fdf6f0';
const BG_CARD  = '#ffffff';
const BG_LIGHT = '#fef3ec';
const TEXT_DARK = '#3d2b1f';
const TEXT_MID  = '#7a5c4e';

const ResultPage = ({ recommendation, onRetake }) => {
  const { product, reasons } = recommendation;

  return (
    <div style={{ minHeight: '100vh', background: BG_PAGE, paddingTop: 90, paddingBottom: 60 }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 20px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 180 }}
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 64, height: 64, borderRadius: '50%',
              background: BG_LIGHT, border: `2px solid ${ACCENT}`,
              marginBottom: 20,
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </motion.div>

          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', fontWeight: 700, color: TEXT_DARK, marginBottom: 10 }}>
            Votre recommandation personnalisée
          </h1>
          <p style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', color: TEXT_MID }}>
            Basé sur votre profil cutané, voici le soin qui vous correspond
          </p>
        </motion.div>

        {/* Product card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{
            background: BG_CARD, borderRadius: 24,
            boxShadow: '0 8px 40px rgba(196,133,106,0.13)',
            overflow: 'hidden', marginBottom: 32,
          }}
        >
          {/* Image */}
          <div style={{
            height: 360, background: BG_LIGHT,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              src={product.image}
              alt={product.name}
              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', padding: 24 }}
            />
            <span style={{
              position: 'absolute', top: 18, right: 18,
              background: '#fff', border: `1.5px solid ${ACCENT}`,
              color: ACCENT, fontSize: '0.78rem', fontFamily: 'Georgia, serif',
              fontWeight: 600, padding: '6px 16px', borderRadius: 40,
              boxShadow: '0 2px 8px rgba(196,133,106,0.12)',
            }}>
              {product.category}
            </span>
          </div>

          {/* Content */}
          <div style={{ padding: '36px 40px' }}>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              style={{ fontFamily: 'Georgia, serif', fontSize: '1.7rem', fontWeight: 700, color: TEXT_DARK, marginBottom: 14 }}
            >
              {product.name}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: TEXT_MID, lineHeight: '1.75', marginBottom: 32 }}
            >
              {product.description}
            </motion.p>

            {/* Why this product */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              style={{
                background: BG_LIGHT, borderRadius: 16,
                border: `1px solid rgba(196,133,106,0.25)`,
                padding: '24px 28px', marginBottom: 32,
              }}
            >
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 700, color: TEXT_DARK, marginBottom: 16 }}>
                Pourquoi ce produit ?
              </h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {reasons.map((reason, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.85 + i * 0.08 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: TEXT_MID, fontFamily: 'Georgia, serif', fontSize: '0.95rem', lineHeight: '1.6' }}
                  >
                    <span style={{ color: ACCENT, marginTop: 3, flexShrink: 0 }}>✦</span>
                    <span>{reason}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              style={{ marginBottom: 36 }}
            >
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 700, color: TEXT_DARK, marginBottom: 16 }}>
                Bénéfices clés
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                {product.benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 + i * 0.08 }}
                    style={{
                      background: '#fff7f3', border: `1px solid rgba(196,133,106,0.2)`,
                      borderRadius: 12, padding: '14px 18px', textAlign: 'center',
                    }}
                  >
                    <p style={{ fontFamily: 'Georgia, serif', fontSize: '0.88rem', color: TEXT_DARK, margin: 0, fontWeight: 600 }}>{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <button
                onClick={onRetake}
                style={{
                  flex: 1, minWidth: 200,
                  background: ACCENT, color: '#fff',
                  border: 'none', borderRadius: 50,
                  padding: '16px 32px', fontSize: '1rem',
                  fontFamily: 'Georgia, serif', fontWeight: 600,
                  cursor: 'pointer', transition: 'opacity 0.2s, transform 0.15s',
                }}
                onMouseEnter={e => { e.target.style.opacity = '0.88'; e.target.style.transform = 'scale(1.02)'; }}
                onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'scale(1)'; }}
              >
                Refaire l'analyse
              </button>
            </motion.div>

            {/* Disclaimer */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              style={{ marginTop: 28, fontFamily: 'Georgia, serif', fontSize: '0.82rem', color: '#b09080', lineHeight: '1.6' }}
            >
              <strong>Note :</strong> Cette recommandation est fondée sur les informations que vous avez fournies. Pour un diagnostic précis, consultez un dermatologue qualifié.
            </motion.p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default ResultPage;
