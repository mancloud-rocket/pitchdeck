import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// BLOOD DROPS - Dramatic bleeding money visualization
// ═══════════════════════════════════════════════════════════════

export const BloodDrops = ({ count = 15 }) => {
  const drops = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 2,
    size: 8 + Math.random() * 12
  }));

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none'
    }}>
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          style={{
            position: 'absolute',
            left: `${drop.x}%`,
            top: -30,
            width: drop.size,
            height: drop.size * 1.4,
            background: `linear-gradient(180deg, ${colors.rocketRed} 0%, #8B0000 100%)`,
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            boxShadow: `0 0 20px ${colors.rocketRed}80, inset 0 -3px 6px rgba(0,0,0,0.3)`,
            filter: 'blur(0.5px)'
          }}
          initial={{ y: -30, opacity: 0, scale: 0.5 }}
          animate={{
            y: ['0vh', '110vh'],
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.8],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            repeatDelay: 2,
            ease: 'easeIn'
          }}
        />
      ))}

      {/* Blood splatter at bottom */}
      <svg 
        style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          width: '100%', 
          height: 150,
          opacity: 0.15
        }}
      >
        <defs>
          <linearGradient id="bloodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors.rocketRed} stopOpacity="0.8" />
            <stop offset="100%" stopColor={colors.rocketRed} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 20, 40, 60, 80].map((x, i) => (
          <motion.ellipse
            key={i}
            cx={`${x + 10}%`}
            cy="100%"
            rx={30 + Math.random() * 50}
            ry={20 + Math.random() * 30}
            fill="url(#bloodGrad)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.5, 0.3], scale: [0, 1.2, 1] }}
            transition={{ 
              duration: 2, 
              delay: 2 + i * 0.5,
              repeat: Infinity,
              repeatDelay: 5
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// Single animated drop for emphasis
export const BigBloodDrop = ({ x = 50, delay = 0 }) => {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: '10%',
        width: 40,
        height: 56,
        background: `radial-gradient(ellipse at 30% 30%, ${colors.rocketRedLight} 0%, ${colors.rocketRed} 50%, #600010 100%)`,
        borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
        boxShadow: `0 0 40px ${colors.rocketRed}, inset 0 -8px 16px rgba(0,0,0,0.4), inset 0 4px 8px rgba(255,255,255,0.2)`,
        zIndex: 5
      }}
      initial={{ y: 0, opacity: 0, scale: 0 }}
      animate={{
        y: [0, 500],
        opacity: [0, 1, 1, 0],
        scale: [0.3, 1, 1.1, 0.9]
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        repeatDelay: 3,
        ease: [0.45, 0, 0.55, 1]
      }}
    />
  );
};

export default BloodDrops;


