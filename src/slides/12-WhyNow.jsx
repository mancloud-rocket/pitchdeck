import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CircuitLines } from '../components/animations/SVGAnimations';
import { RevealMask, Card3D, MorphingBlob } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 12 - WHY NOW / WHY US
// Rocketbot colors
// ═══════════════════════════════════════════════════════════════

const WhyNowSlide = () => {
  const reasons = [
    {
      icon: '🌊',
      title: 'AI Inflection Point',
      desc: 'GPT-4, Claude transforming automation. We\'re integrating first.'
    },
    {
      icon: '🏆',
      title: 'Market Leadership',
      desc: '#1 in LATAM with 650+ clients. Distribution + trust to scale.'
    },
    {
      icon: '🛡️',
      title: 'Defensible Moat',
      desc: '7 years of integrations, local presence, compliance built.'
    },
    {
      icon: '📈',
      title: 'Perfect Timing',
      desc: 'LATAM digitizing fast. Automation spend up 30%+ annually.'
    }
  ];

  return (
    <Slide 
      id="whynow"
      background="linear-gradient(135deg, #08050a 0%, #0D1117 100%)"
    >
      {/* Morphing blob background */}
      <motion.div
        style={{ position: 'absolute', top: '10%', right: '5%', opacity: 0.15 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 2 }}
      >
        <MorphingBlob size={500} color={colors.rocketRed} opacity={0.15} speed={12} />
      </motion.div>

      <GlowOrb size={500} color={colors.rocketRed} x="30%" y="60%" blur={180} opacity={0.1} />

      {/* Circuit decoration */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: 80,
          right: '10%',
          opacity: 0.1
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <CircuitLines width={400} height={150} />
      </motion.div>

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 900
            }}>
              Why <span style={{ color: colors.rocketRed }}>Now</span>?
            </h2>
          </RevealMask>
          <motion.p
            style={{
              fontSize: 18,
              color: colors.white50,
              marginTop: 15
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            The stars are aligning for intelligent automation
          </motion.p>
        </div>

        {/* Reasons grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 25,
          maxWidth: 1000,
          margin: '0 auto'
        }}>
          {reasons.map((reason, i) => (
            <Card3D key={i} intensity={10}>
              <motion.div
                style={{
                  padding: 35,
                  background: `linear-gradient(135deg, ${colors.rocketRed}08, transparent)`,
                  borderRadius: 24,
                  border: `1px solid ${colors.rocketRed}25`,
                  display: 'flex',
                  gap: 25,
                  alignItems: 'flex-start'
                }}
                initial={{ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                whileHover={{
                  borderColor: colors.rocketRed + '50',
                  background: `linear-gradient(135deg, ${colors.rocketRed}12, ${colors.rocketRed}05)`
                }}
              >
                {/* Icon */}
                <motion.div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    background: `${colors.rocketRed}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    flexShrink: 0
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {reason.icon}
                </motion.div>

                {/* Content */}
                <div>
                  <h3 style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: colors.rocketRed,
                    marginBottom: 10
                  }}>
                    {reason.title}
                  </h3>
                  <p style={{
                    fontSize: 14,
                    color: colors.white50,
                    lineHeight: 1.6
                  }}>
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          style={{
            marginTop: 60,
            textAlign: 'center',
            padding: '30px 60px',
            background: `linear-gradient(90deg, transparent, ${colors.rocketRed}10, transparent)`,
            borderRadius: 20
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p style={{
            fontSize: 20,
            color: colors.white,
            fontWeight: 500
          }}>
            "We're building the <span style={{ color: colors.rocketRed }}>AI-powered automation layer</span> for enterprises."
          </p>
          <span style={{ fontSize: 14, color: colors.white50, marginTop: 10, display: 'block' }}>
            — J.J. Herrera, CEO
          </span>
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default WhyNowSlide;
