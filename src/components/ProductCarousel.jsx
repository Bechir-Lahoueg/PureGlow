import { useRef, useEffect, useState } from 'react';
import { products } from '../data/products';

// Extract brand from product name ("Name – Brand" pattern)
const getBrand = (name) => {
  const parts = name.split('–');
  return parts.length > 1 ? parts[parts.length - 1].trim() : '';
};

const CARD_WIDTH = 320; // px including gap

const ProductCarousel = () => {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const [paused, setPaused] = useState(false);

  // Duplicate list for seamless infinite loop
  const items = [...products, ...products, ...products];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = products.length * CARD_WIDTH;
    const speed = 0.3; // px per frame

    const step = () => {
      if (!paused) {
        posRef.current += speed;
        if (posRef.current >= totalWidth) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animRef.current);
  }, [paused]);

  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #fff5f8 0%, #fdf6f0 100%)',
        padding: '60px 0',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <p
          style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: '#c06b8a',
            marginBottom: '10px',
          }}
        >
          Nos Produits
        </p>
        <h2
          style={{
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 700,
            color: '#2d1b3d',
            fontFamily: "'Georgia', serif",
            margin: 0,
          }}
        >
          Découvrez notre sélection
        </h2>
        <div
          style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, #c06b8a, #a855f7)',
            margin: '14px auto 0',
            borderRadius: '2px',
          }}
        />
      </div>

      {/* Gradient fade edges */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to right, #fff5f8, transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to left, #fdf6f0, transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Scrolling track */}
        <div
          style={{ overflow: 'hidden', paddingBottom: '8px' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            style={{
              display: 'flex',
              gap: '24px',
              width: 'max-content',
              willChange: 'transform',
            }}
          >
            {items.map((product, idx) => {
              const brand = getBrand(product.name);
              return (
                <div
                  key={`${product.id}-${idx}`}
                  style={{
                    width: '296px',
                    flexShrink: 0,
                    background: '#ffffff',
                    borderRadius: '22px',
                    boxShadow: '0 4px 24px rgba(192, 107, 138, 0.10)',
                    padding: '28px 22px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    border: '1px solid rgba(192,107,138,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(192, 107, 138, 0.22)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(192, 107, 138, 0.10)';
                  }}
                >
                  {/* Product image */}
                  <div
                    style={{
                      width: '160px',
                      height: '160px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, #fdf2f8 0%, #fdf6f0 100%)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        maxWidth: '140px',
                        maxHeight: '140px',
                        objectFit: 'contain',
                      }}
                    />
                  </div>

                  {/* Brand badge */}
                  {brand && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        color: '#c06b8a',
                        background: 'rgba(192,107,138,0.08)',
                        borderRadius: '20px',
                        padding: '4px 14px',
                      }}
                    >
                      {brand}
                    </span>
                  )}

                  {/* Full product name */}
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#2d1b3d',
                      textAlign: 'center',
                      lineHeight: 1.45,
                      margin: 0,
                      // Cap at 3 lines
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {product.name}
                  </p>

                  {/* Category */}
                  <p
                    style={{
                      fontSize: '13px',
                      color: '#9b7aaa',
                      margin: 0,
                      textAlign: 'center',
                      lineHeight: 1.3,
                    }}
                  >
                    {product.category}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
