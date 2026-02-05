import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { ParticleField, GlowOrb, OrbitRings } from '../components/animations/ParticleField';
import { AnimatedRocket } from '../components/animations/SVGAnimations';
import { MorphingBlob, FloatingElement, RevealMask, MagneticButton } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 13 - CTA / THANK YOU
// Rocketbot colors
// ═══════════════════════════════════════════════════════════════

const CTASlide = () => {
  return (
    <Slide
      id="cta"
      background="radial-gradient(ellipse at 50% 30%, #150812 0%, #0A0A0F 50%, #050508 100%)"
    >
      {/* Particles */}
      <ParticleField count={100} color="rgba(188, 0, 23, 0.35)" maxSize={3} />

      {/* Morphing blobs */}
      <motion.div
        style={{ position: 'absolute', top: '20%', left: '10%', opacity: 0.2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2 }}
      >
        <MorphingBlob size={400} color={colors.rocketRed} opacity={0.15} speed={10} />
      </motion.div>

      {/* Glows */}
      <GlowOrb size={600} color={colors.rocketRed} x="50%" y="35%" blur={200} opacity={0.15} />

      {/* Orbit rings */}
      <motion.div
        style={{
          position: 'absolute',
          left: '50%',
          top: '38%',
          transform: 'translate(-50%, -50%)'
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1.5 }}
      >
        <OrbitRings size={500} color={colors.rocketRed} rings={4} />
      </motion.div>

      <SlideContent style={{ alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}>
        {/* Rocket */}
        <FloatingElement amplitude={12} duration={5}>
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.8 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatedRocket size={140} />
          </motion.div>
        </FloatingElement>

        <motion.span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: colors.rocketRed,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            marginBottom: 15,
            display: 'block',
            marginTop: 20
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          THE ASK
        </motion.span>

        {/* Main message */}
        <RevealMask delay={0.3} direction="up">
          <h1 style={{
            fontSize: 'clamp(3rem, 7vw, 5.5rem)',
            fontWeight: 900,
            marginTop: 10,
            marginBottom: 20,
            lineHeight: 1,
            color: colors.rocketRed,
            textShadow: `0 0 60px ${colors.rocketRed}50`
          }}>
            Join the
            <span style={{ display: 'block', color: colors.white }}>Revolution.</span>
          </h1>
        </RevealMask>

        <motion.p
          style={{
            fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
            color: colors.white50,
            marginBottom: 50,
            maxWidth: 600
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Join us in building the future of enterprise automation
        </motion.p>

        {/* The Ask - Clear and prominent */}
        <motion.div
          style={{
            padding: '30px 50px',
            background: colors.dark700,
            borderRadius: 24,
            border: `1px solid ${colors.rocketRed}40`,
            marginBottom: 40,
            boxShadow: `0 0 60px ${colors.rocketRed}20`
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <span style={{
            fontSize: 14,
            color: colors.white50,
            display: 'block',
            marginBottom: 10
          }}>
            We're raising
          </span>
          <span style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            color: colors.rocketRed,
            display: 'block',
            textShadow: `0 0 40px ${colors.rocketRed}60`
          }}>
            $1.5M Bridge
          </span>
          <span style={{
            fontSize: 14,
            color: colors.white50,
            display: 'block',
            marginTop: 10
          }}>
            to accelerate AI development and expand globally
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          style={{
            display: 'flex',
            gap: 20,
            marginBottom: 40
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <MagneticButton strength={0.2}>
            <motion.a
              href="https://www.rocketbot.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '18px 40px',
                background: colors.rocketRed,
                borderRadius: 30,
                fontSize: 16,
                fontWeight: 700,
                color: colors.white,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: `0 0 40px ${colors.rocketRedGlow}`
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 60px ${colors.rocketRedGlow}`
              }}
              whileTap={{ scale: 0.98 }}
            >
              🌐 rocketbot.com
            </motion.a>
          </MagneticButton>

          <MagneticButton strength={0.2}>
            <motion.a
              href="mailto:jj@rocketbot.com"
              style={{
                padding: '18px 40px',
                background: 'transparent',
                border: `2px solid ${colors.white30}`,
                borderRadius: 30,
                fontSize: 16,
                fontWeight: 600,
                color: colors.white,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10
              }}
              whileHover={{
                borderColor: colors.rocketRed,
                color: colors.rocketRed,
                scale: 1.05
              }}
              whileTap={{ scale: 0.98 }}
            >
              ✉️ jj@rocketbot.com
            </motion.a>
          </MagneticButton>
        </motion.div>

        {/* Tagline */}
        <motion.p
          style={{
            position: 'absolute',
            bottom: 40,
            fontSize: 12,
            color: colors.white20,
            letterSpacing: '0.3em',
            textTransform: 'uppercase'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          Democratizing Automation for Everyone
        </motion.p>
      </SlideContent>
    </Slide>
  );
};

export default CTASlide;
