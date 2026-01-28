import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { ParticleField, GlowOrb, OrbitRings } from '../components/animations/ParticleField';
import { AnimatedRocket } from '../components/animations/SVGAnimations';
import { MorphingBlob, FloatingElement, RevealMask } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 01 - COVER (YC-STYLE)
// One powerful statement + visual impact
// ═══════════════════════════════════════════════════════════════

const CoverSlide = () => {
  return (
    <Slide 
      id="cover"
      background="linear-gradient(135deg, #050508 0%, #0a0512 50%, #0D1117 100%)"
    >
      {/* Animated morphing blobs */}
      <motion.div
        style={{ position: 'absolute', top: '10%', right: '10%', opacity: 0.4 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2 }}
      >
        <MorphingBlob size={500} color={colors.rocketRed} opacity={0.15} speed={10} />
      </motion.div>
      <motion.div
        style={{ position: 'absolute', bottom: '20%', left: '5%', opacity: 0.3 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <MorphingBlob size={400} color={colors.cyan} opacity={0.1} speed={12} />
      </motion.div>

      {/* Particles */}
      <ParticleField count={80} color="rgba(188, 0, 23, 0.4)" maxSize={3} />
      
      {/* Subtle grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(188, 0, 23, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(188, 0, 23, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)'
      }} />

      {/* Orbit rings */}
      <motion.div
        style={{
          position: 'absolute',
          left: '50%',
          top: '42%',
          transform: 'translate(-50%, -50%)'
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <OrbitRings size={550} color={colors.rocketRed} rings={4} />
      </motion.div>

      <SlideContent 
        style={{ 
          alignItems: 'center', 
          textAlign: 'center',
          height: '100%',
          justifyContent: 'center'
        }}
        stagger={false}
      >
        {/* Floating Rocket */}
        <FloatingElement amplitude={15} duration={5} rotation={3}>
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2 
            }}
          >
            <AnimatedRocket size={160} />
          </motion.div>
        </FloatingElement>

        {/* Main headline with reveal */}
        <RevealMask delay={0.6} direction="up">
          <motion.h1 
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              fontWeight: 900,
              marginTop: 30,
              marginBottom: 0,
              lineHeight: 0.95,
              letterSpacing: '-0.03em'
            }}
          >
            <span style={{ 
              display: 'block', 
              color: colors.white,
              textShadow: '0 0 80px rgba(255,255,255,0.1)'
            }}>
              AI Agents That
            </span>
          </motion.h1>
        </RevealMask>
        
        <RevealMask delay={0.8} direction="up">
          <motion.h1 
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              fontWeight: 900,
              marginBottom: 30,
              lineHeight: 0.95,
              letterSpacing: '-0.03em'
            }}
          >
            <span 
              className="text-gradient"
              style={{ 
                display: 'block',
                filter: 'drop-shadow(0 0 60px rgba(188, 0, 23, 0.4))'
              }}
            >
              Work For You
            </span>
          </motion.h1>
        </RevealMask>

        {/* Value prop */}
        <motion.p
          style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
            color: colors.white50,
            maxWidth: 750,
            lineHeight: 1.6,
            marginBottom: 50
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          The enterprise automation platform combining <span style={{ color: colors.white70 }}>RPA + Agentic AI</span>
          <br />
          <span style={{ color: colors.rocketRed }}>$3.2M ARR</span> • <span style={{ color: colors.cyan }}>650+ enterprises</span> • <span style={{ color: colors.purple }}>#1 in LATAM, expanding globally</span>
        </motion.p>

        {/* Funding badge */}
        <motion.div
          style={{
            display: 'flex',
            gap: 15,
            alignItems: 'center'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.div
            style={{
              padding: '12px 28px',
              background: `linear-gradient(135deg, ${colors.rocketRed}20, ${colors.rocketRed}05)`,
              border: `1px solid ${colors.rocketRed}40`,
              borderRadius: 30,
              fontSize: 14,
              fontWeight: 700,
              color: colors.white
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: `0 0 40px ${colors.rocketRed}40`
            }}
          >
            🚀 Raising <span style={{ color: colors.rocketRed }}>$1.5M</span> Bridge Round
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: 50,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <motion.div
            style={{
              width: 1,
              height: 40,
              background: `linear-gradient(to bottom, ${colors.rocketRed}, transparent)`
            }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default CoverSlide;
