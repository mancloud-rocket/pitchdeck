import { motion } from 'framer-motion';
import { useState } from 'react';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CountingNumber, RevealMask, MorphingBlob } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 05 - MARKET OPPORTUNITY
// Simplified CEO-level narrative
// ═══════════════════════════════════════════════════════════════

const MarketSlide = () => {
  const [hoveredMarket, setHoveredMarket] = useState(null);

  const markets = [
    {
      id: 'global',
      label: 'Global Market',
      value: 50,
      suffix: 'B',
      desc: 'Intelligent Automation 2030',
      size: 260
    },
    {
      id: 'regional',
      label: 'LATAM + Spain',
      value: 8,
      suffix: 'B',
      desc: 'Our Core Addressable Space',
      size: 200
    },
    {
      id: 'projection',
      label: 'Rocketbot Goal',
      value: 50,
      suffix: 'M',
      desc: '5-Year Revenue Projection',
      size: 150,
      share: '0.625% Share'
    }
  ];

  return (
    <Slide
      id="market"
      background="radial-gradient(ellipse at 30% 40%, #1a0508 0%, #0A0A0F 50%, #050508 100%)"
    >
      <Starfield />

      {/* Floating particles background */}
      <motion.div
        style={{ position: 'absolute', top: '5%', left: '0%', opacity: 0.1 }}
      >
        <MorphingBlob size={600} color={colors.rocketRed} opacity={0.15} speed={12} />
      </motion.div>

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              marginBottom: 10,
              display: 'block'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            THE ARENA
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              fontWeight: 900,
              marginBottom: 0,
              color: colors.white
            }}>
              A <span style={{ color: colors.rocketRed }}>$50B Tide</span>.
              <br />A Regional Monopoly.
            </h2>
          </RevealMask>
        </div>

        {/* Simplified Market Visual */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 60,
          marginBottom: 60
        }}>
          {markets.map((market, i) => (
            <motion.div
              key={market.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative'
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              onMouseEnter={() => setHoveredMarket(market.id)}
              onMouseLeave={() => setHoveredMarket(null)}
            >
              {/* The Sphere */}
              <motion.div
                style={{
                  width: market.size,
                  height: market.size,
                  borderRadius: '50%',
                  background: `
                    radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 60%),
                    radial-gradient(circle at 50% 50%, ${market.id === 'projection' ? colors.rocketRed : 'rgba(255,255,255,0.05)'} 0%, transparent 100%)
                  `,
                  border: `1px solid ${market.id === 'projection' ? colors.rocketRed : 'rgba(255,255,255,0.15)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: market.id === 'projection' ? `0 0 50px ${colors.rocketRed}30` : 'none'
                }}
                animate={hoveredMarket === market.id ? {
                  scale: 1.05,
                  borderColor: market.id === 'projection' ? colors.rocketRed : 'rgba(255,255,255,0.4)',
                  boxShadow: market.id === 'projection' ? `0 0 70px ${colors.rocketRed}50` : '0 0 40px rgba(255,255,255,0.1)'
                } : {}}
              >
                {/* Percentage Badge for Projection */}
                {market.share && (
                  <motion.div
                    style={{
                      position: 'absolute',
                      top: '15%',
                      background: colors.rocketRed,
                      padding: '4px 8px',
                      borderRadius: 4,
                      fontSize: 9,
                      fontWeight: 800,
                      color: colors.white
                    }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {market.share}
                  </motion.div>
                )}

                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: market.id === 'projection' ? colors.white : 'rgba(255,255,255,0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 5
                }}>
                  {market.label}
                </span>
                <span style={{
                  fontSize: market.size > 200 ? 50 : 36,
                  fontWeight: 900,
                  color: colors.white,
                  lineHeight: 1
                }}>
                  ${market.value}{market.suffix}
                </span>
              </motion.div>

              {/* Label Below */}
              <div style={{ marginTop: 20, textAlign: 'center' }}>
                <span style={{
                  fontSize: 12,
                  color: market.id === 'projection' ? colors.white : 'rgba(255,255,255,0.4)',
                  fontWeight: 500
                }}>
                  {market.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Realities (Replacing drivers with direct statements) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 30,
          marginTop: 20
        }}>
          {[
            { label: 'Market Gap', value: 'High Demand', desc: 'Enterprise need for AI execution in LATAM/Spain.' },
            { label: 'Expansion', value: 'Spain Hub', desc: 'Bridgehead to the European Enterprise market.' },
            { label: 'Profitability', value: 'Scalable ROI', desc: 'Efficient growth model with 650+ existing clients.' }
          ].map((item, i) => (
            <motion.div
              key={i}
              style={{
                padding: '20px 25px',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.05)'
              }}
              whileHover={{ borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.03)' }}
            >
              <span style={{ fontSize: 9, color: colors.rocketRed, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {item.label}
              </span>
              <div style={{ fontSize: 18, fontWeight: 800, color: colors.white, margin: '5px 0' }}>
                {item.value}
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', lineHeight: 1.4, margin: 0 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </SlideContent>
    </Slide>
  );
};

// Simple Starfield to match previous slides
const Starfield = () => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, opacity: 0.3 }}>
    {Array.from({ length: 40 }).map((_, i) => (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: 1.5,
          height: 1.5,
          borderRadius: '50%',
          background: '#fff'
        }}
        animate={{ opacity: [0.1, 0.5, 0.1] }}
        transition={{ duration: 2 + Math.random() * 2, repeat: Infinity }}
      />
    ))}
  </div>
);

export default MarketSlide;
