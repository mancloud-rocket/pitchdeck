import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { Card3D, RevealMask, StaggerContainer, StaggerItem } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 07 - PRODUCT SUITE
// Cleaner, less text per card
// ═══════════════════════════════════════════════════════════════

const ProductsSlide = () => {
  const products = [
    {
      name: 'RPA Studio',
      icon: '🎨',
      tagline: 'Build',
      desc: 'Visual drag-and-drop builder',
      highlight: '500+ commands',
      color: colors.rocketRed
    },
    {
      name: 'Orchestrator',
      icon: '🎛️',
      tagline: 'Scale',
      desc: 'Deploy & monitor everywhere',
      highlight: 'Cloud + On-prem',
      color: colors.rocketRed
    },
    {
      name: 'Saturn Studio',
      icon: '🪐',
      tagline: 'Agents',
      desc: 'AI that reasons & acts',
      highlight: 'Human-in-Loop',
      color: colors.rocketRed
    },
    {
      name: 'AI Studio',
      icon: '🧠',
      tagline: 'Intelligence',
      desc: 'Process any document',
      highlight: '88% faster',
      color: colors.rocketRed
    },
    {
      name: 'Xperience',
      icon: '📋',
      tagline: 'Forms',
      desc: 'Smart forms → automation',
      highlight: 'No-code',
      color: colors.rocketRed
    }
  ];

  return (
    <Slide 
      id="products"
      background="linear-gradient(180deg, #0D1117 0%, #050508 100%)"
    >
      <GlowOrb size={400} color={colors.rocketRed} x="50%" y="50%" blur={180} opacity={0.08} />

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.white50,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: 15,
              display: 'block'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            The Platform
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800
            }}>
              One <span style={{ color: colors.rocketRed }}>Complete</span> Suite
            </h2>
          </RevealMask>
        </div>

        {/* Products - 5 columns, minimal */}
        <StaggerContainer staggerDelay={0.08} initialDelay={0.2}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 20
          }}>
            {products.map((product, i) => (
              <StaggerItem key={i}>
                <Card3D intensity={12}>
                  <motion.div
                    style={{
                      padding: '30px 20px',
                      background: colors.dark700,
                      borderRadius: 20,
                      border: `1px solid ${colors.white10}`,
                      height: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center'
                    }}
                    whileHover={{
                      borderColor: colors.rocketRed + '50',
                      y: -10,
                      boxShadow: `0 20px 60px ${colors.rocketRed}15`
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Top accent */}
                    <motion.div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 40,
                        height: 3,
                        background: colors.rocketRed,
                        borderRadius: '0 0 3px 3px'
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + (i * 0.08) }}
                    />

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
                        marginBottom: 16
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {product.icon}
                    </motion.div>

                    {/* Tagline */}
                    <span style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: colors.rocketRed,
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      marginBottom: 6
                    }}>
                      {product.tagline}
                    </span>

                    {/* Name */}
                    <h3 style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: colors.white,
                      marginBottom: 8
                    }}>
                      {product.name}
                    </h3>

                    {/* Short description */}
                    <p style={{
                      fontSize: 12,
                      color: colors.white50,
                      lineHeight: 1.4,
                      marginBottom: 12,
                      flex: 1
                    }}>
                      {product.desc}
                    </p>

                    {/* Highlight badge */}
                    <span style={{
                      fontSize: 10,
                      fontWeight: 600,
                      padding: '5px 12px',
                      background: `${colors.rocketRed}20`,
                      color: colors.rocketRed,
                      borderRadius: 12
                    }}>
                      {product.highlight}
                    </span>
                  </motion.div>
                </Card3D>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {/* Flow diagram - simplified */}
        <motion.div
          style={{
            marginTop: 50,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 20
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {[
            { step: '1', label: 'Build' },
            { step: '2', label: 'Add AI' },
            { step: '3', label: 'Deploy' },
            { step: '4', label: 'Scale' }
          ].map((item, i) => (
            <motion.div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: 20 }}
            >
              <div style={{
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: `${colors.rocketRed}20`,
                border: `2px solid ${colors.rocketRed}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
              }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: colors.rocketRed }}>
                  {item.step}
                </span>
              </div>
              <span style={{ fontSize: 13, color: colors.white50, minWidth: 50 }}>
                {item.label}
              </span>
              {i < 3 && (
                <span style={{ color: colors.rocketRed, fontSize: 20 }}>→</span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default ProductsSlide;
