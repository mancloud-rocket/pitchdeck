import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { Slide } from '../components/Slide';
import { RevealMask } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 07 - PRODUCT SUITE (YC-Ready)
// CEO-level storytelling with ecosystem narrative
// ═══════════════════════════════════════════════════════════════

const ProductsSlide = () => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.5 }); // Trigger when 50% visible

  useEffect(() => {
    if (isInView && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [isInView]);

  const products = [
    { name: 'RPA Studio', stat: '500+ commands', desc: 'Visual builder' },
    { name: 'Orchestrator', stat: 'Cloud + On-prem', desc: 'Deploy anywhere' },
    { name: 'Saturn Studio', stat: 'Human-in-Loop', desc: 'AI Agents' },
    { name: 'AI Studio', stat: '88% faster', desc: 'Document AI' },
    { name: 'Xperience', stat: 'No-code', desc: 'Smart forms' }
  ];

  return (
    <Slide
      id="products"
      background="#050508"
    >
      {/* FULLSCREEN VIDEO BACKGROUND */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden'
        }}
      >
        <video
          ref={videoRef}
          src="/assets/videos/Professional_technology_product_202602052341_.mp4"
          muted
          playsInline
          loop={false}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center right'
          }}
        />

        {/* Dark gradient overlay for text readability */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(5,5,8,0.97) 0%, rgba(5,5,8,0.85) 35%, rgba(5,5,8,0.3) 55%, transparent 75%)',
          pointerEvents: 'none'
        }} />
      </div>

      {/* Subtle floating particles */}
      <FloatingParticles />

      {/* LEFT: Content Zone */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '50%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: '4vw',
        zIndex: 10
      }}>
        {/* Storytelling Tag */}
        <motion.span
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: colors.rocketRed,
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            marginBottom: 20
          }}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          THE PLATFORM
        </motion.span>

        {/* Massive Headline */}
        <RevealMask delay={0.1} direction="up">
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.0,
            marginBottom: 20
          }}>
            Build Once.
            <br />
            <span style={{
              color: colors.rocketRed,
              textShadow: `0 0 60px ${colors.rocketRed}50`
            }}>Scale Everywhere.</span>
          </h2>
        </RevealMask>

        {/* Subheadline - The Hook */}
        <motion.p
          style={{
            fontSize: 17,
            fontWeight: 400,
            color: colors.white70,
            lineHeight: 1.6,
            maxWidth: 480,
            marginBottom: 40
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          The only platform where <strong style={{ color: colors.white }}>business users build</strong>,
          {' '}<strong style={{ color: colors.white }}>AI enhances</strong>,
          {' '}and <strong style={{ color: colors.white }}>IT governs</strong> —
          {' '}all in one unified workflow.
        </motion.p>

        {/* 5 Product Mini-Cards (Horizontal) */}
        <motion.div
          style={{
            display: 'flex',
            gap: 12,
            marginBottom: 35,
            flexWrap: 'wrap'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {products.map((product, i) => (
            <motion.div
              key={i}
              style={{
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10,
                minWidth: 110,
                textAlign: 'center'
              }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + (i * 0.07) }}
              whileHover={{
                borderColor: colors.rocketRed + '60',
                background: 'rgba(188,0,23,0.08)'
              }}
            >
              <div style={{
                fontSize: 13,
                fontWeight: 800,
                color: colors.white,
                marginBottom: 4
              }}>
                {product.name}
              </div>
              <div style={{
                fontSize: 10,
                fontWeight: 600,
                color: colors.rocketRed,
                marginBottom: 2
              }}>
                {product.stat}
              </div>
              <div style={{
                fontSize: 9,
                color: colors.white40
              }}>
                {product.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Ecosystem/Moat Stat */}
        <motion.div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 15,
            padding: '16px 22px',
            background: `linear-gradient(90deg, ${colors.rocketRed}15, transparent)`,
            borderLeft: `3px solid ${colors.rocketRed}`,
            borderRadius: '0 8px 8px 0'
          }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div>
            <div style={{
              fontSize: 13,
              color: colors.white70,
              marginBottom: 4
            }}>
              Customers using <strong style={{ color: colors.white }}>3+ modules</strong>
            </div>
            <div style={{
              display: 'flex',
              gap: 25
            }}>
              <span>
                <strong style={{ fontSize: 22, fontWeight: 900, color: colors.rocketRed }}>47%</strong>
                <span style={{ fontSize: 11, color: colors.white50, marginLeft: 5 }}>higher retention</span>
              </span>
              <span>
                <strong style={{ fontSize: 22, fontWeight: 900, color: colors.rocketRed }}>2.3x</strong>
                <span style={{ fontSize: 11, color: colors.white50, marginLeft: 5 }}>ACV</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </Slide>
  );
};

// Subtle floating particles for ambient motion
const FloatingParticles = () => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 5, pointerEvents: 'none' }}>
    {Array.from({ length: 20 }).map((_, i) => (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          left: `${Math.random() * 45}%`,
          top: `${Math.random() * 100}%`,
          width: 2,
          height: 2,
          borderRadius: '50%',
          background: '#fff',
          opacity: 0.15
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0.1, 0.25, 0.1]
        }}
        transition={{
          duration: 6 + Math.random() * 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: Math.random() * 3
        }}
      />
    ))}
  </div>
);

export default ProductsSlide;
