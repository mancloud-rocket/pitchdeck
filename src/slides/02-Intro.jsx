import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { Card3D, RevealMask, StaggerContainer, StaggerItem } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 02 - WHAT WE DO (CINEMATIC)
// Asymmetric layout optimized for video negative space
// ═══════════════════════════════════════════════════════════════

const IntroSlide = () => {
  return (
    <Slide id="intro" background="#050508">
      {/* Video Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden'
      }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        >
          <source src="/assets/videos/Cinematic_slowmotion_launch_202602052227_901.mp4" type="video/mp4" />
        </video>

        {/* Subtle Gradient Overlay - ensuring text readability on the left */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, #050508 0%, rgba(5,5,8,0.7) 30%, transparent 80%)',
          zIndex: 1
        }} />
      </div>

      <SlideContent style={{
        height: '100%',
        justifyContent: 'center',
        paddingLeft: '8vw', // Generous left padding for asymmetric balance
        zIndex: 10
      }}>
        <div style={{ maxWidth: '45vw' }}> {/* Constrained width to live in the "dark void" */}

          {/* Section tag - Ultra Minimal */}
          <motion.div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 30,
              padding: '6px 18px',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 30,
              fontSize: 11,
              fontWeight: 700,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span style={{
              width: 5,
              height: 5,
              background: colors.rocketRed,
              borderRadius: '50%',
              boxShadow: `0 0 10px ${colors.rocketRed}`
            }} />
            THE MISSION
          </motion.div>

          {/* Headline - Large & Cinematic */}
          <RevealMask delay={0.2} direction="up">
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: 25,
              color: colors.white,
              letterSpacing: '-0.02em',
              textShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
              From Rigid Bots to
              <span style={{ display: 'block', color: colors.rocketRed }}>
                Fluid Intelligence.
              </span>
            </h2>
          </RevealMask>

          {/* Value Prop Body */}
          <motion.p
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.6,
              marginBottom: 45,
              fontWeight: 400
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            The production-grade platform connecting
            <strong style={{ color: colors.white, fontWeight: 600 }}> traditional RPA legacy systems </strong>
            with modern <strong style={{ color: colors.white, fontWeight: 600 }}>Agentic Intelligence</strong>.
          </motion.p>

          {/* Product Cards Grid - Refined Glassmorphism */}
          <StaggerContainer staggerDelay={0.1} initialDelay={0.6}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 16,
              marginBottom: 40
            }}>
              {[
                { icon: 'n', name: 'RPA Studio', desc: '500+ Deep Commands' },
                { icon: 'i', name: 'AI Agents', desc: 'Autonomous Reasoning' },
                { icon: 'o', name: 'Orchestrator', desc: 'Enterprise-grade Scale' },
                { icon: 's', name: 'Xperience', desc: 'Adaptive Smart Forms' }
              ].map((item, i) => (
                <StaggerItem key={i}>
                  <Card3D intensity={5}>
                    <motion.div
                      style={{
                        padding: '20px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 16,
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 15
                      }}
                      whileHover={{
                        borderColor: colors.rocketRed + '30',
                        background: 'rgba(255, 255, 255, 0.05)',
                        y: -4
                      }}
                    >
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: `${colors.rocketRed}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        color: colors.rocketRed
                      }}>
                        {item.icon === 'n' ? '⚙️' : item.icon === 'i' ? '🧠' : item.icon === 'o' ? '🕸️' : '📋'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13, color: colors.white }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{item.desc}</div>
                      </div>
                    </motion.div>
                  </Card3D>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {/* Achievement Badge */}
          <motion.div
            style={{
              padding: '12px 24px',
              background: 'rgba(188, 0, 23, 0.08)',
              border: `1px solid ${colors.rocketRed}30`,
              backdropFilter: 'blur(5px)',
              borderRadius: 40,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>
              First automation live in
            </span>
            <span style={{ fontSize: 16, fontWeight: 900, color: colors.rocketRed, letterSpacing: '0.02em' }}>
              48 HOURS
            </span>
          </motion.div>
        </div>
      </SlideContent>
    </Slide>
  );
};

export default IntroSlide;
