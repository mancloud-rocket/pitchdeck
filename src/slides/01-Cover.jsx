import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { colors } from '../styles/theme';
import { RevealMask, FloatingElement } from '../components/animations/AdvancedAnimations';
// SLIDE 01 - COVER (CINEMATIC VIDEO)
// Minimal content, maximum impact
// ═══════════════════════════════════════════════════════════════

const CoverSlide = () => {
  return (
    <Slide id="cover" background="#000">
      {/* Video Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0
      }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.6 // Slightly darkened for text readability
          }}
        >
          <source src="/assets/videos/hero-background.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignette Overlay to focus center */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, transparent 0%, #050508 90%)',
          zIndex: 1
        }} />

        {/* Subtle scanline texture for "screen" feel */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
          backgroundSize: '100% 2px, 3px 100%',
          zIndex: 2,
          pointerEvents: 'none'
        }} />
      </div>

      <SlideContent
        style={{
          alignItems: 'center',
          textAlign: 'center',
          height: '100%',
          justifyContent: 'center',
          zIndex: 10,
          position: 'relative'
        }}
        stagger={false}
      >
        {/* Main headline - Centered & Powerful */}
        <motion.div
          animate={{
            y: [-12, 12, -12],
            scale: [1, 1.03, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <RevealMask delay={0.5} direction="up" style={{ overflow: 'visible' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/assets/images/logo-white.png"
                alt="Rocketbot Logo"
                style={{
                  width: 'clamp(350px, 60vw, 800px)',
                  height: 'auto',
                  display: 'block'
                }}
              />
            </motion.div>
          </RevealMask>
        </motion.div>

        {/* Minimal Subtitle */}
        <motion.p
          style={{
            marginTop: 30,
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
            color: colors.white70,
            fontWeight: 500,
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          The Enterprise Automation Platform
        </motion.p>

        {/* Bottom Bar - Minimal Glass */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: 60,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '12px 30px',
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 50,
            display: 'flex',
            gap: 30,
            alignItems: 'center'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          {[
            { label: 'ARR', value: '$3.2M' },
            { label: 'Clients', value: '650+' },
            { label: 'Market', value: '#1 LATAM' }
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ color: colors.white40, fontSize: 12, textTransform: 'uppercase', fontWeight: 600 }}>{item.label}</span>
              <span style={{ color: colors.white, fontSize: 14, fontWeight: 700 }}>{item.value}</span>
              {i < 2 && <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.1)', marginLeft: 30 }} />}
            </div>
          ))}
        </motion.div>

      </SlideContent>
    </Slide>
  );
};

export default CoverSlide;
