import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { BloodDrops, BigBloodDrop } from '../components/animations/BloodDrops';
import { CountingNumber, RevealMask, Card3D, StaggerContainer, StaggerItem } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 03 - THE PROBLEM
// Bleeding money - dramatic red theme
// ═══════════════════════════════════════════════════════════════

const ProblemSlide = () => {
  const painPoints = [
    {
      stat: '40%',
      title: 'of employee time',
      desc: 'wasted on repetitive tasks'
    },
    {
      stat: '67%',
      title: 'of RPA projects',
      desc: 'fail to scale beyond pilot'
    },
    {
      stat: '$0',
      title: 'LATAM-focused',
      desc: 'enterprise RPA solutions'
    }
  ];

  return (
    <Slide 
      id="problem"
      background="linear-gradient(135deg, #150508 0%, #0A0508 50%, #050508 100%)"
    >
      {/* Blood drops animation */}
      <BloodDrops count={20} />
      <BigBloodDrop x={15} delay={0} />
      <BigBloodDrop x={85} delay={2} />
      
      <GlowOrb size={600} color={colors.rocketRed} x="30%" y="50%" blur={200} opacity={0.15} />

      {/* Dramatic red accent line */}
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 5,
          height: '100%',
          background: `linear-gradient(to bottom, transparent, ${colors.rocketRed}, transparent)`
        }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />

      <SlideContent>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          {/* Left side - The problem statement */}
          <div>
            <motion.span
              style={{
                display: 'inline-block',
                fontSize: 12,
                fontWeight: 600,
                color: colors.rocketRed,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginBottom: 25,
                padding: '6px 14px',
                background: `${colors.rocketRed}15`,
                borderRadius: 4
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              💀 The Problem
            </motion.span>

            <RevealMask delay={0.2} direction="up">
              <h2 style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 30
              }}>
                Enterprises are
                <span style={{ 
                  display: 'block', 
                  color: colors.rocketRed,
                  textShadow: `0 0 60px ${colors.rocketRed}50`
                }}>
                  bleeding money
                </span>
                on manual work
              </h2>
            </RevealMask>

            <motion.p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                color: colors.white50,
                lineHeight: 1.7,
                marginBottom: 40
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Skilled employees waste hours on copy-paste, data entry, and repetitive processes.
              <strong style={{ color: colors.white }}> The cost? Billions in lost productivity.</strong>
            </motion.p>

            {/* Big scary number */}
            <motion.div
              style={{
                padding: '30px 40px',
                background: `linear-gradient(135deg, ${colors.rocketRed}20, ${colors.rocketRed}05)`,
                borderLeft: `5px solid ${colors.rocketRed}`,
                borderRadius: '0 20px 20px 0',
                boxShadow: `0 0 80px ${colors.rocketRed}20`
              }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                <span style={{
                  fontSize: 'clamp(3.5rem, 7vw, 5rem)',
                  fontWeight: 900,
                  color: colors.rocketRed,
                  filter: `drop-shadow(0 0 40px ${colors.rocketRed}60)`,
                  lineHeight: 1
                }}>
                  $<CountingNumber value={600} duration={2.5} />B+
                </span>
              </div>
              <span style={{ fontSize: 16, color: colors.white70 }}>
                Lost annually to manual work in SMBs worldwide
              </span>
            </motion.div>
          </div>

          {/* Right side - Pain point cards */}
          <StaggerContainer staggerDelay={0.12} initialDelay={0.3}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {painPoints.map((point, i) => (
                <StaggerItem key={i}>
                  <Card3D intensity={8}>
                    <motion.div
                      style={{
                        padding: 28,
                        background: `linear-gradient(135deg, ${colors.rocketRed}10, ${colors.dark700})`,
                        borderRadius: 20,
                        border: `1px solid ${colors.rocketRed}30`,
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      whileHover={{
                        borderColor: colors.rocketRed + '60',
                        boxShadow: `0 0 40px ${colors.rocketRed}20`
                      }}
                    >
                      {/* Accent */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: 5,
                        height: '100%',
                        background: colors.rocketRed
                      }} />

                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                        <motion.span
                          style={{
                            fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                            fontWeight: 900,
                            color: colors.rocketRed,
                            filter: `drop-shadow(0 0 20px ${colors.rocketRed}50)`,
                            lineHeight: 1
                          }}
                          initial={{ scale: 0.5 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: 'spring', delay: 0.5 + (i * 0.1) }}
                        >
                          {point.stat}
                        </motion.span>
                        <div>
                          <h4 style={{
                            fontSize: 17,
                            fontWeight: 700,
                            color: colors.white,
                            marginBottom: 4
                          }}>
                            {point.title}
                          </h4>
                          <p style={{
                            fontSize: 13,
                            color: colors.white50,
                            lineHeight: 1.4
                          }}>
                            {point.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </Card3D>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </SlideContent>
    </Slide>
  );
};

export default ProblemSlide;
