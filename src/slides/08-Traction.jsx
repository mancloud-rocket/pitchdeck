import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CountingNumber, RevealMask, Card3D, MorphingBlob } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 08 - TRACTION
// More impactful, dramatic numbers
// ═══════════════════════════════════════════════════════════════

const TractionSlide = () => {
  const metrics = [
    { 
      value: 3.2, 
      prefix: '$',
      suffix: 'M',
      label: 'ARR', 
      sublabel: '2024',
      growth: '+30% YoY'
    },
    { 
      value: 650, 
      prefix: '',
      suffix: '+',
      label: 'Enterprise Clients', 
      sublabel: 'Active',
      growth: '+85 last quarter'
    },
    { 
      value: 95, 
      prefix: '',
      suffix: '%',
      label: 'Net Retention', 
      sublabel: 'NRR',
      growth: 'Best in class'
    },
    { 
      value: 18, 
      prefix: '$',
      suffix: 'K',
      label: 'Avg Contract', 
      sublabel: 'ACV',
      growth: '+15% YoY'
    }
  ];

  const logos = [
    'Banco Estado', 'Claro', 'Movistar', 'Falabella', 
    'LATAM Airlines', 'Sodimac', 'BCI', 'Cencosud'
  ];

  return (
    <Slide 
      id="traction"
      background="radial-gradient(ellipse at 50% 30%, #150810 0%, #0A0A0F 50%, #050508 100%)"
    >
      {/* Background effect */}
      <motion.div
        style={{ position: 'absolute', top: '5%', right: '10%', opacity: 0.15 }}
      >
        <MorphingBlob size={500} color={colors.rocketRed} opacity={0.2} speed={15} />
      </motion.div>

      <GlowOrb size={500} color={colors.rocketRed} x="50%" y="30%" blur={200} opacity={0.12} />

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: 15,
              display: 'block'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            📈 Traction
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800
            }}>
              Proven <span style={{ color: colors.rocketRed }}>Product-Market Fit</span>
            </h2>
          </RevealMask>
        </div>

        {/* Big metrics - dramatic */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 25,
          marginBottom: 50
        }}>
          {metrics.map((metric, i) => (
            <Card3D key={i} intensity={10}>
              <motion.div
                style={{
                  padding: '35px 25px',
                  background: `linear-gradient(180deg, ${colors.rocketRed}12 0%, ${colors.dark700} 100%)`,
                  borderRadius: 24,
                  border: `1px solid ${colors.rocketRed}30`,
                  position: 'relative',
                  overflow: 'hidden',
                  textAlign: 'center'
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                whileHover={{
                  borderColor: colors.rocketRed + '60',
                  boxShadow: `0 0 60px ${colors.rocketRed}20`
                }}
              >
                {/* Top glow */}
                <motion.div
                  style={{
                    position: 'absolute',
                    top: -40,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 100,
                    height: 80,
                    background: colors.rocketRed,
                    filter: 'blur(50px)',
                    opacity: 0.4
                  }}
                  animate={{
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                {/* Value */}
                <motion.div
                  style={{
                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                    fontWeight: 900,
                    color: colors.white,
                    marginBottom: 8,
                    lineHeight: 1,
                    textShadow: `0 0 40px ${colors.rocketRed}50`
                  }}
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: 0.3 + (i * 0.1) }}
                >
                  {metric.prefix}<CountingNumber value={metric.value} duration={2} decimals={metric.value < 10 ? 1 : 0} />{metric.suffix}
                </motion.div>

                {/* Label */}
                <div style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: colors.white70,
                  marginBottom: 4
                }}>
                  {metric.label}
                </div>
                <div style={{ fontSize: 11, color: colors.white40, marginBottom: 12 }}>
                  {metric.sublabel}
                </div>

                {/* Growth indicator */}
                <div style={{
                  fontSize: 11,
                  color: colors.rocketRed,
                  padding: '5px 12px',
                  background: `${colors.rocketRed}15`,
                  borderRadius: 8,
                  display: 'inline-block',
                  fontWeight: 600
                }}>
                  {metric.growth}
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>

        {/* Success metrics row */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
            padding: '30px 60px',
            background: colors.dark700,
            borderRadius: 20,
            border: `1px solid ${colors.white10}`,
            marginBottom: 30
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          {[
            { value: '30,000+', label: 'Hours saved monthly' },
            { value: '$500K+', label: 'Avg annual savings' },
            { value: '27x', label: 'Average ROI' }
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <motion.span
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: colors.rocketRed,
                  display: 'block',
                  textShadow: `0 0 20px ${colors.rocketRed}40`
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.8 + (i * 0.1) }}
              >
                {item.value}
              </motion.span>
              <span style={{ fontSize: 11, color: colors.white50 }}>
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Client logos */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 15
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          <span style={{ 
            fontSize: 11, 
            color: colors.white30, 
            width: '100%', 
            textAlign: 'center',
            marginBottom: 10 
          }}>
            Trusted by leading enterprises
          </span>
          {logos.map((logo, i) => (
            <motion.span
              key={i}
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: colors.white30,
                padding: '8px 16px',
                background: colors.white05,
                borderRadius: 8
              }}
              whileHover={{ color: colors.white, background: colors.white10 }}
            >
              {logo}
            </motion.span>
          ))}
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default TractionSlide;
