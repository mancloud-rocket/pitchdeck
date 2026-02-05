import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { RevealMask } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 04 - THE SOLUTION (CEO-LEVEL NARRATIVE)
// "Rules Break. Intelligence Adapts."
// ═══════════════════════════════════════════════════════════════

// Starfield Background
const Starfield = () => {
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 50, // Only left half
    y: Math.random() * 100,
    size: Math.random() * 1.5 + 0.5,
    opacity: Math.random() * 0.3 + 0.1,
    duration: Math.random() * 3 + 2
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
      {stars.map(star => (
        <motion.div
          key={star.id}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            background: '#fff'
          }}
          animate={{ opacity: [star.opacity, star.opacity * 0.2, star.opacity] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

// Animated Breaking Chain → Flowing Energy
const EvolutionVisual = () => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 30,
      marginBottom: 40
    }}>
      {/* BEFORE: Breaking/Rigid Structure */}
      <motion.div
        style={{
          position: 'relative',
          width: 120,
          height: 120
        }}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        {/* Rigid Grid Lines (breaking apart) */}
        <svg viewBox="0 0 80 80" style={{ width: '100%', height: '100%' }}>
          {/* Horizontal lines with break */}
          <motion.line x1="10" y1="20" x2="35" y2="20" stroke="rgba(255,80,80,0.4)" strokeWidth="2"
            animate={{ x2: [35, 32, 35] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.line x1="45" y1="20" x2="70" y2="20" stroke="rgba(255,80,80,0.4)" strokeWidth="2"
            animate={{ x1: [45, 48, 45] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.line x1="10" y1="40" x2="35" y2="40" stroke="rgba(255,80,80,0.5)" strokeWidth="2"
            animate={{ x2: [35, 30, 35] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.line x1="45" y1="40" x2="70" y2="40" stroke="rgba(255,80,80,0.5)" strokeWidth="2"
            animate={{ x1: [45, 50, 45] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.line x1="10" y1="60" x2="35" y2="60" stroke="rgba(255,80,80,0.4)" strokeWidth="2"
            animate={{ x2: [35, 33, 35] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <motion.line x1="45" y1="60" x2="70" y2="60" stroke="rgba(255,80,80,0.4)" strokeWidth="2"
            animate={{ x1: [45, 47, 45] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />

          {/* X Mark in center */}
          <motion.path
            d="M35 35 L45 45 M45 35 L35 45"
            stroke={colors.rocketRed}
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </svg>

        <span style={{
          position: 'absolute',
          bottom: -25,
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: 10,
          color: 'rgba(255,255,255,0.35)',
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          whiteSpace: 'nowrap'
        }}>
          Rigid Rules
        </span>
      </motion.div>

      {/* Transformation Arrow */}
      <motion.div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7 }}
      >
        <motion.div
          style={{
            width: 70,
            height: 3,
            background: `linear-gradient(90deg, rgba(255,80,80,0.5), ${colors.rocketRed})`,
            borderRadius: 2,
            position: 'relative'
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              right: -6,
              top: -4,
              width: 0,
              height: 0,
              borderTop: '6px solid transparent',
              borderBottom: '6px solid transparent',
              borderLeft: `10px solid ${colors.rocketRed}`
            }}
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* AFTER: Flowing Intelligence */}
      <motion.div
        style={{
          position: 'relative',
          width: 120,
          height: 120
        }}
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <svg viewBox="0 0 80 80" style={{ width: '100%', height: '100%' }}>
          {/* Flowing curves */}
          <motion.path
            d="M15 40 Q30 20, 40 40 T65 40"
            fill="none"
            stroke={colors.rocketRed}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M15 50 Q30 70, 40 50 T65 50"
            fill="none"
            stroke={colors.rocketRed}
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Center glow */}
          <motion.circle
            cx="40"
            cy="40"
            r="12"
            fill={colors.rocketRed}
            animate={{
              r: [12, 14, 12],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <circle cx="40" cy="40" r="6" fill="#fff" />
        </svg>

        <span style={{
          position: 'absolute',
          bottom: -25,
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: 10,
          color: colors.rocketRed,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          whiteSpace: 'nowrap',
          fontWeight: 700
        }}>
          Adaptive AI
        </span>
      </motion.div>
    </div>
  );
};

const SolutionSlide = () => {
  return (
    <Slide id="solution" background="#030305">
      <Starfield />

      {/* Video Background - Shifted RIGHT */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '60%', // Adjusted width for larger content
        height: '100%',
        zIndex: 1,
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
            objectFit: 'cover',
            objectPosition: 'center center'
          }}
        >
          <source src="/assets/videos/Reshoot_backward_202602052249_02mr4.mp4" type="video/mp4" />
        </video>

        {/* Fade from left */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, #030305 0%, rgba(3,3,5,0.7) 40%, transparent 70%)',
          zIndex: 2
        }} />
      </div>

      <SlideContent style={{
        height: '100%',
        justifyContent: 'center',
        paddingLeft: '4vw', // Increased left padding
        zIndex: 10
      }}>
        <div style={{ maxWidth: '42vw' }}> {/* Increased max width */}

          {/* Tag */}
          <motion.div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 20,
              fontSize: 12, // Increased tag font size
              fontWeight: 800,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.3em'
            }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span style={{ width: 25, height: 1.5, background: colors.rocketRed }} />
            THE BREAKTHROUGH
          </motion.div>

          {/* Headline */}
          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', // Increased headline font size
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: 30,
              color: colors.white,
              letterSpacing: '-0.02em'
            }}>
              <span style={{
                display: 'block',
                marginBottom: 10
              }}>
                Rules Shatter.
              </span>
              <span style={{ color: colors.rocketRed }}>Intelligence Adapts.</span>
            </h2>
          </RevealMask>

          {/* Aha Moment */}
          <motion.p
            style={{
              fontSize: 'clamp(1.1rem, 1.4vw, 1.3rem)', // Increased body font size
              color: 'rgba(255,255,255,0.6)',
              lineHeight: 1.6,
              marginBottom: 40
            }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <span style={{ color: colors.rocketRed, fontWeight: 700 }}>67%</span> of RPA fails — bots break on exceptions.
            <br />
            Our AI <strong style={{ color: colors.white }}>reasons through ambiguity</strong>.
          </motion.p>

          {/* Evolution Visual */}
          <EvolutionVisual />

          {/* Results Row */}
          <motion.div
            style={{
              display: 'flex',
              gap: 40, // Increased gap between stats
              paddingTop: 30,
              borderTop: '1px solid rgba(255,255,255,0.06)'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            {[
              { value: '48h', label: 'First automation' },
              { value: '94%', label: 'Success rate' },
              { value: '$2.4M', label: 'Avg. savings' }
            ].map((stat, i) => (
              <div key={i}>
                <span style={{
                  fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', // Increased stats font size
                  fontWeight: 900,
                  color: i === 0 ? colors.rocketRed : colors.white,
                  display: 'block',
                  lineHeight: 1,
                  marginBottom: 6
                }}>
                  {stat.value}
                </span>
                <span style={{
                  fontSize: 10, // Increased labels font size
                  color: 'rgba(255,255,255,0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </SlideContent>
    </Slide>
  );
};

export default SolutionSlide;
