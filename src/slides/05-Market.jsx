import { motion } from 'framer-motion';
import { useState } from 'react';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CountingNumber, RevealMask, MorphingBlob } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 05 - MARKET OPPORTUNITY
// Fixed layout - no overlapping
// ═══════════════════════════════════════════════════════════════

const MarketSlide = () => {
  const [hoveredMarket, setHoveredMarket] = useState(null);

  const markets = [
    { 
      id: 'tam', 
      label: 'TAM', 
      value: 50, 
      suffix: 'B',
      desc: 'Global IPA Market 2030',
      size: 260
    },
    { 
      id: 'sam', 
      label: 'SAM', 
      value: 8, 
      suffix: 'B',
      desc: 'LATAM + Spain Enterprise',
      size: 200
    },
    { 
      id: 'som', 
      label: 'SOM', 
      value: 500, 
      suffix: 'M',
      desc: '5-Year Achievable',
      size: 150
    }
  ];

  return (
    <Slide 
      id="market"
      background="radial-gradient(ellipse at 30% 40%, #1a0508 0%, #0A0A0F 50%, #050508 100%)"
    >
      {/* Background blob */}
      <motion.div
        style={{ position: 'absolute', top: '5%', left: '0%', opacity: 0.15 }}
      >
        <MorphingBlob size={600} color={colors.rocketRed} opacity={0.15} speed={12} />
      </motion.div>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 2 + Math.random() * 3,
            height: 2 + Math.random() * 3,
            borderRadius: '50%',
            background: colors.rocketRed,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.2
          }}
          animate={{
            y: [-15, 15, -15],
            opacity: [0.1, 0.4, 0.1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity
          }}
        />
      ))}

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: 10,
              display: 'block'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Market Opportunity
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 900,
              marginBottom: 0
            }}>
              A <span style={{ 
                color: colors.rocketRed,
                textShadow: `0 0 60px ${colors.rocketRed}50`
              }}>$50 Billion</span> opportunity
            </h2>
          </RevealMask>
        </div>

        {/* TAM/SAM/SOM - Horizontal row, no overlap */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 50,
          marginBottom: 50,
          padding: '0 5%'
        }}>
          {markets.map((market, i) => (
            <motion.div
              key={market.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ 
                type: 'spring',
                stiffness: 100,
                delay: 0.3 + (i * 0.15)
              }}
              onMouseEnter={() => setHoveredMarket(market.id)}
              onMouseLeave={() => setHoveredMarket(null)}
            >
              {/* 3D Sphere */}
              <motion.div
                style={{
                  width: market.size,
                  height: market.size,
                  borderRadius: '50%',
                  background: `
                    radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.12) 0%, transparent 40%),
                    radial-gradient(ellipse at 70% 80%, rgba(0,0,0,0.4) 0%, transparent 50%),
                    radial-gradient(circle at 50% 50%, ${colors.rocketRed}35 0%, ${colors.rocketRed}12 50%, #200508 100%)
                  `,
                  border: `2px solid ${colors.rocketRed}40`,
                  boxShadow: hoveredMarket === market.id 
                    ? `0 0 80px ${colors.rocketRed}40, inset 0 0 60px ${colors.rocketRed}25`
                    : `0 0 40px ${colors.rocketRed}20, inset 0 0 40px ${colors.rocketRed}15`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.3 }}
              >
                {/* Reflection highlight */}
                <div style={{
                  position: 'absolute',
                  top: '8%',
                  left: '12%',
                  width: '35%',
                  height: '20%',
                  borderRadius: '50%',
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)',
                  filter: 'blur(6px)'
                }} />

                {/* Content */}
                <span style={{
                  fontSize: market.size > 200 ? 13 : 11,
                  fontWeight: 600,
                  color: colors.white50,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}>
                  {market.label}
                </span>
                <span style={{
                  fontSize: market.size > 220 ? 48 : market.size > 170 ? 38 : 28,
                  fontWeight: 900,
                  color: colors.white,
                  lineHeight: 1,
                  margin: '5px 0',
                  textShadow: `0 0 25px ${colors.rocketRed}`
                }}>
                  ${market.value}{market.suffix}
                </span>
                <span style={{
                  fontSize: market.size > 200 ? 11 : 9,
                  color: colors.white50,
                  textAlign: 'center',
                  maxWidth: '75%'
                }}>
                  {market.desc}
                </span>

                {/* Pulse ring */}
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: -8,
                    borderRadius: '50%',
                    border: `1px solid ${colors.rocketRed}`
                  }}
                  initial={{ scale: 1, opacity: 0.4 }}
                  animate={{ scale: 1.2, opacity: 0 }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Market drivers */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 30,
            marginTop: 20
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          {[
            { stat: '80%', label: 'enterprises accelerating automation' },
            { stat: '25%', label: 'CAGR for intelligent automation' },
            { stat: '50%', label: 'plan full automation by 2027' }
          ].map((item, i) => (
            <motion.div
              key={i}
              style={{
                textAlign: 'center',
                padding: '20px 35px',
                background: `${colors.rocketRed}08`,
                borderRadius: 16,
                border: `1px solid ${colors.rocketRed}20`
              }}
              whileHover={{ 
                borderColor: colors.rocketRed + '40',
                background: `${colors.rocketRed}12`
              }}
            >
              <span style={{
                fontSize: 32,
                fontWeight: 900,
                color: colors.rocketRed,
                display: 'block',
                textShadow: `0 0 20px ${colors.rocketRed}50`
              }}>
                {item.stat}
              </span>
              <span style={{ fontSize: 11, color: colors.white50 }}>
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Source */}
        <motion.span
          style={{
            display: 'block',
            marginTop: 30,
            textAlign: 'center',
            fontSize: 10,
            color: colors.white20
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          Sources: Gartner, McKinsey, IDC 2024-2025
        </motion.span>
      </SlideContent>
    </Slide>
  );
};

export default MarketSlide;
