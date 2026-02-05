import { motion } from 'framer-motion';
import { useMemo } from 'react';

// ═══════════════════════════════════════════════════════════════
// PARTICLE FIELD - Floating particles background effect
// ═══════════════════════════════════════════════════════════════

export const ParticleField = ({ 
  count = 50, 
  color = 'rgba(188, 0, 23, 0.3)',
  maxSize = 4,
  minSize = 1 
}) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: minSize + Math.random() * (maxSize - minSize),
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
    }));
  }, [count, maxSize, minSize]);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0
    }}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: color,
            boxShadow: `0 0 ${particle.size * 2}px ${color}`,
          }}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ 
            y: '-100vh',
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// GRID LINES - Animated grid background
// ═══════════════════════════════════════════════════════════════

export const GridLines = ({ 
  color = 'rgba(255, 255, 255, 0.03)',
  size = 60,
  animate = true 
}) => {
  return (
    <motion.div 
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`,
        pointerEvents: 'none',
        zIndex: 0
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: animate ? 1 : 0 }}
      transition={{ duration: 1.5 }}
    />
  );
};

// ═══════════════════════════════════════════════════════════════
// GLOW ORB - Animated glowing orb
// ═══════════════════════════════════════════════════════════════

export const GlowOrb = ({ 
  size = 400,
  color = 'var(--rocket-red)',
  x = '50%',
  y = '50%',
  blur = 100,
  opacity = 0.3
}) => {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        filter: `blur(${blur}px)`,
        opacity: opacity,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 0
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [opacity, opacity * 1.5, opacity],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    />
  );
};

// ═══════════════════════════════════════════════════════════════
// ORBIT RINGS - Rotating orbital rings
// ═══════════════════════════════════════════════════════════════

export const OrbitRings = ({ 
  size = 500,
  color = 'var(--rocket-red)',
  rings = 3 
}) => {
  return (
    <div style={{
      position: 'absolute',
      width: size,
      height: size,
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none'
    }}>
      {Array.from({ length: rings }, (_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            inset: i * 40,
            border: `1px solid ${color}`,
            borderRadius: '50%',
            opacity: 0.2 - (i * 0.05),
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 20 + (i * 10),
            repeat: Infinity,
            ease: 'linear',
            direction: i % 2 === 0 ? 'normal' : 'reverse'
          }}
        >
          {/* Orbital dot */}
          <motion.div
            style={{
              position: 'absolute',
              top: -4,
              left: '50%',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 20px ${color}`,
              transform: 'translateX(-50%)'
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default ParticleField;


