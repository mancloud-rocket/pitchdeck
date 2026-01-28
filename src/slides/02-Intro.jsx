import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { BrainExplosion } from '../components/animations/BrainExplosion';
import { Card3D, RevealMask, StaggerContainer, StaggerItem } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 02 - WHAT WE DO
// Products below, brain on right - clean layout
// ═══════════════════════════════════════════════════════════════

const IntroSlide = () => {
  return (
    <Slide 
      id="intro"
      background="linear-gradient(180deg, #0D1117 0%, #050508 100%)"
    >
      <GlowOrb size={500} color={colors.rocketRed} x="70%" y="40%" blur={200} opacity={0.1} />

      <SlideContent style={{ justifyContent: 'center', height: '100%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.2fr 1fr', 
          gap: 60, 
          alignItems: 'center',
          maxWidth: 1200
        }}>
          {/* Left - Text content + Products */}
          <div>
            {/* Section tag */}
            <motion.div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 25,
                padding: '8px 20px',
                background: colors.white05,
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 600,
                color: colors.white50,
                textTransform: 'uppercase',
                letterSpacing: '0.15em'
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span style={{ 
                width: 6, 
                height: 6, 
                background: colors.rocketRed, 
                borderRadius: '50%',
                boxShadow: `0 0 10px ${colors.rocketRed}`
              }} />
              What We Do
            </motion.div>

            {/* Main statement */}
            <RevealMask delay={0.2} direction="up">
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 20
              }}>
                We build <span style={{ color: colors.rocketRed }}>AI agents</span> that
                <span style={{ display: 'block' }}>automate enterprise work</span>
              </h2>
            </RevealMask>

            {/* Elaboration */}
            <motion.p
              style={{
                fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)',
                color: colors.white50,
                maxWidth: 480,
                lineHeight: 1.7,
                marginBottom: 35
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Our platform combines <strong style={{ color: colors.white }}>traditional RPA</strong> with 
              <strong style={{ color: colors.white }}> Agentic AI</strong> that can reason, interpret, and make decisions.
            </motion.p>

            {/* Products grid - BELOW the text */}
            <StaggerContainer staggerDelay={0.08} initialDelay={0.5}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                {[
                  { icon: '🤖', name: 'RPA Studio', desc: '500+ Commands' },
                  { icon: '🧠', name: 'AI Agents', desc: 'Saturn + AI Studio' },
                  { icon: '🎛️', name: 'Orchestrator', desc: 'Scale Infinitely' },
                  { icon: '📋', name: 'Xperience', desc: 'Smart Forms' }
                ].map((item, i) => (
                  <StaggerItem key={i}>
                    <Card3D intensity={10}>
                      <motion.div
                        style={{
                          padding: '16px 14px',
                          background: colors.dark600,
                          borderRadius: 14,
                          border: `1px solid ${colors.white10}`,
                          textAlign: 'center'
                        }}
                        whileHover={{ 
                          borderColor: colors.rocketRed + '50',
                          background: colors.dark500,
                          y: -5
                        }}
                      >
                        <span style={{ fontSize: 26, display: 'block', marginBottom: 8 }}>
                          {item.icon}
                        </span>
                        <span style={{ 
                          fontSize: 12, 
                          fontWeight: 700, 
                          color: colors.white,
                          display: 'block',
                          marginBottom: 2
                        }}>
                          {item.name}
                        </span>
                        <span style={{ fontSize: 10, color: colors.white50 }}>
                          {item.desc}
                        </span>
                      </motion.div>
                    </Card3D>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>

            {/* Time to value */}
            <motion.div
              style={{
                marginTop: 25,
                padding: '14px 20px',
                background: `linear-gradient(135deg, ${colors.rocketRed}12, transparent)`,
                borderLeft: `3px solid ${colors.rocketRed}`,
                borderRadius: '0 10px 10px 0',
                display: 'inline-block'
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <span style={{ fontSize: 12, color: colors.white50 }}>First automation live in </span>
              <span style={{ fontSize: 20, fontWeight: 800, color: colors.rocketRed }}>48 hours</span>
            </motion.div>
          </div>

          {/* Right - Brain Animation */}
          <motion.div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <BrainExplosion size={420} />
          </motion.div>
        </div>
      </SlideContent>
    </Slide>
  );
};

export default IntroSlide;
