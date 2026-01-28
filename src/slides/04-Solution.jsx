import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { AIBrain } from '../components/animations/SVGAnimations';
import { Card3D, RevealMask, FloatingElement, MorphingBlob } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 04 - THE SOLUTION
// Show the Agentic AI vision - Rocketbot colors
// ═══════════════════════════════════════════════════════════════

const SolutionSlide = () => {
  return (
    <Slide 
      id="solution"
      background="linear-gradient(180deg, #050508 0%, #080810 50%, #0D1117 100%)"
    >
      <GlowOrb size={500} color={colors.rocketRed} x="75%" y="35%" blur={180} opacity={0.1} />
      
      <motion.div
        style={{ position: 'absolute', top: '20%', left: '60%', opacity: 0.15 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 2 }}
      >
        <MorphingBlob size={600} color={colors.rocketRed} opacity={0.1} speed={15} />
      </motion.div>

      <SlideContent>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, alignItems: 'center' }}>
          {/* Left - Solution description */}
          <div>
            <motion.span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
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
              <span style={{ fontSize: 16 }}>⚡</span> The Solution
            </motion.span>

            <RevealMask delay={0.2} direction="up">
              <h2 style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 30
              }}>
                From <span style={{ color: colors.white50 }}>Rules-Based RPA</span>
                <span style={{ display: 'block' }}>to <span style={{ color: colors.rocketRed }}>Agentic AI</span></span>
              </h2>
            </RevealMask>

            <motion.p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                color: colors.white50,
                lineHeight: 1.7,
                marginBottom: 40
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Traditional RPA follows <strong style={{ color: colors.white }}>IF-THEN rules</strong>. Great for back-office, 
              but fails with customers. Our <strong style={{ color: colors.rocketRed }}>AI Agents</strong> can 
              <strong style={{ color: colors.white }}> reason</strong>, <strong style={{ color: colors.white }}>interpret</strong>, and 
              <strong style={{ color: colors.white }}> make decisions</strong> — with human oversight when needed.
            </motion.p>

            {/* The two paradigms */}
            <div style={{ display: 'flex', gap: 20, marginBottom: 30 }}>
              <motion.div
                style={{
                  flex: 1,
                  padding: 20,
                  background: colors.dark700,
                  borderRadius: 16,
                  border: `1px solid ${colors.white10}`
                }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <span style={{ fontSize: 12, color: colors.white40, display: 'block', marginBottom: 8 }}>
                  TRADITIONAL RPA
                </span>
                <span style={{ fontSize: 20, display: 'block', marginBottom: 6 }}>🔧</span>
                <span style={{ fontSize: 13, color: colors.white70 }}>
                  "If cell A1 = X, then copy to B1"
                </span>
                <span style={{ fontSize: 11, color: colors.white30, display: 'block', marginTop: 8 }}>
                  Fixed rules, breaks easily
                </span>
              </motion.div>

              <motion.div
                style={{
                  flex: 1,
                  padding: 20,
                  background: `linear-gradient(135deg, ${colors.rocketRed}15, ${colors.rocketRed}05)`,
                  borderRadius: 16,
                  border: `1px solid ${colors.rocketRed}40`
                }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <span style={{ fontSize: 12, color: colors.rocketRed, display: 'block', marginBottom: 8 }}>
                  AGENTIC AI
                </span>
                <span style={{ fontSize: 20, display: 'block', marginBottom: 6 }}>🧠</span>
                <span style={{ fontSize: 13, color: colors.white }}>
                  "Reconcile and alert if overdue"
                </span>
                <span style={{ fontSize: 11, color: colors.rocketRed, display: 'block', marginTop: 8 }}>
                  Interprets, reasons, adapts
                </span>
              </motion.div>
            </div>

            {/* Key stat */}
            <motion.div
              style={{
                padding: '20px 25px',
                background: `linear-gradient(135deg, ${colors.rocketRed}10, transparent)`,
                borderRadius: 12,
                display: 'inline-block'
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <span style={{ fontSize: 14, color: colors.white50 }}>Time to first automation: </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: colors.rocketRed }}>48 hours</span>
            </motion.div>
          </div>

          {/* Right - Visual + key differentiators */}
          <div>
            {/* AI Brain visualization */}
            <FloatingElement amplitude={10} duration={6}>
              <motion.div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: 40,
                  position: 'relative'
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <div style={{
                  position: 'absolute',
                  width: 250,
                  height: 250,
                  background: `radial-gradient(circle, ${colors.rocketRed}30 0%, transparent 70%)`,
                  filter: 'blur(50px)',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }} />
                <AIBrain size={260} />
              </motion.div>
            </FloatingElement>

            {/* Key capabilities */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { icon: '🎯', title: 'Saturn Studio', desc: 'AI agents via natural language' },
                { icon: '📄', title: 'AI Studio', desc: 'Extract from docs & audio' },
                { icon: '👤', title: 'Human-in-Loop', desc: 'Human decides when unsure' },
                { icon: '🔄', title: 'Self-Healing', desc: 'Bots adapt to changes' }
              ].map((cap, i) => (
                <Card3D key={i} intensity={10}>
                  <motion.div
                    style={{
                      padding: 18,
                      background: colors.dark700,
                      borderRadius: 14,
                      border: `1px solid ${colors.white10}`
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    whileHover={{ borderColor: colors.rocketRed + '40' }}
                  >
                    <span style={{ fontSize: 22, display: 'block', marginBottom: 8 }}>{cap.icon}</span>
                    <h4 style={{ fontSize: 14, fontWeight: 700, color: colors.white, marginBottom: 4 }}>
                      {cap.title}
                    </h4>
                    <p style={{ fontSize: 11, color: colors.white50, lineHeight: 1.4 }}>
                      {cap.desc}
                    </p>
                  </motion.div>
                </Card3D>
              ))}
            </div>
          </div>
        </div>
      </SlideContent>
    </Slide>
  );
};

export default SolutionSlide;
