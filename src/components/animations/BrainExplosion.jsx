import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// BRAIN EXPLOSION - Dramatic AI head visualization
// Particles, neural connections, knowledge explosion
// ═══════════════════════════════════════════════════════════════

export const BrainExplosion = ({ size = 400 }) => {
  // Neural connection points
  const neurons = [
    { x: 50, y: 25 }, { x: 30, y: 35 }, { x: 70, y: 35 },
    { x: 40, y: 45 }, { x: 60, y: 45 }, { x: 50, y: 55 },
    { x: 35, y: 55 }, { x: 65, y: 55 }, { x: 45, y: 65 },
    { x: 55, y: 65 }, { x: 50, y: 40 }, { x: 42, y: 50 },
    { x: 58, y: 50 }
  ];

  // Explosion particles
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    angle: (i * 9) + Math.random() * 20,
    distance: 80 + Math.random() * 120,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2
  }));

  // Knowledge symbols floating out
  const symbols = ['⚡', '💡', '🔗', '📊', '🎯', '✨', '🚀', '⭐'];

  return (
    <div style={{ 
      position: 'relative', 
      width: size, 
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Background glow */}
      <motion.div
        style={{
          position: 'absolute',
          width: size * 0.8,
          height: size * 0.8,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.rocketRed}40 0%, transparent 70%)`,
          filter: 'blur(40px)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Explosion particles */}
      {particles.map((p) => {
        const rad = (p.angle * Math.PI) / 180;
        const x = Math.cos(rad) * p.distance;
        const y = Math.sin(rad) * p.distance;
        
        return (
          <motion.div
            key={p.id}
            style={{
              position: 'absolute',
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.id % 3 === 0 ? colors.rocketRed : colors.white,
              boxShadow: `0 0 ${p.size * 2}px ${p.id % 3 === 0 ? colors.rocketRed : colors.white}`
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{
              x: [0, x * 0.5, x],
              y: [0, y * 0.5, y],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              repeatDelay: 1
            }}
          />
        );
      })}

      {/* Floating knowledge symbols */}
      {symbols.map((symbol, i) => {
        const angle = (i * 45) * Math.PI / 180;
        const radius = size * 0.35;
        
        return (
          <motion.span
            key={i}
            style={{
              position: 'absolute',
              fontSize: 20,
              filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))'
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              opacity: 0, 
              scale: 0 
            }}
            animate={{
              x: [0, Math.cos(angle) * radius * 0.5, Math.cos(angle) * radius],
              y: [0, Math.sin(angle) * radius * 0.5 - 20, Math.sin(angle) * radius - 40],
              opacity: [0, 1, 0],
              scale: [0, 1.2, 0.8],
              rotate: [0, 10, -10]
            }}
            transition={{
              duration: 3,
              delay: 0.5 + i * 0.3,
              repeat: Infinity,
              repeatDelay: 2
            }}
          >
            {symbol}
          </motion.span>
        );
      })}

      {/* Main SVG - Head with brain */}
      <svg
        viewBox="0 0 100 100"
        style={{ width: size * 0.6, height: size * 0.6, position: 'relative', zIndex: 10 }}
      >
        <defs>
          {/* Brain gradient */}
          <radialGradient id="brainGradient" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor={colors.rocketRed} stopOpacity="0.9" />
            <stop offset="50%" stopColor={colors.rocketRed} stopOpacity="0.6" />
            <stop offset="100%" stopColor="#500010" stopOpacity="0.8" />
          </radialGradient>
          
          {/* Glow filter */}
          <filter id="brainGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor={colors.rocketRed} floodOpacity="0.6" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Head silhouette */}
        <motion.path
          d="M50,90 
             C30,90 20,75 20,60 
             L20,50 
             C20,25 35,10 50,10 
             C65,10 80,25 80,50 
             L80,60 
             C80,75 70,90 50,90"
          fill="none"
          stroke={colors.white30}
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2 }}
        />

        {/* Brain shape */}
        <motion.path
          d="M35,30 
             Q30,35 32,45 
             Q28,50 30,55 
             Q33,62 40,60 
             Q45,65 50,62 
             Q55,65 60,60 
             Q67,62 70,55 
             Q72,50 68,45 
             Q70,35 65,30 
             Q60,22 50,25 
             Q40,22 35,30"
          fill="url(#brainGradient)"
          filter="url(#brainGlow)"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Brain folds */}
        <motion.g
          stroke={colors.rocketRed}
          strokeWidth="0.8"
          fill="none"
          opacity={0.6}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
        >
          <path d="M40,35 Q45,40 40,48" />
          <path d="M50,30 Q52,40 50,50" />
          <path d="M60,35 Q55,40 60,48" />
          <path d="M45,55 Q50,52 55,55" />
        </motion.g>

        {/* Neural network connections */}
        {neurons.map((n1, i) => 
          neurons.slice(i + 1).map((n2, j) => {
            const dist = Math.sqrt(Math.pow(n2.x - n1.x, 2) + Math.pow(n2.y - n1.y, 2));
            if (dist < 20) {
              return (
                <motion.line
                  key={`${i}-${j}`}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  stroke={colors.white}
                  strokeWidth="0.3"
                  opacity={0.4}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, opacity: [0.2, 0.6, 0.2] }}
                  transition={{ 
                    duration: 2, 
                    delay: 1.5 + i * 0.1,
                    opacity: { duration: 1.5, repeat: Infinity }
                  }}
                />
              );
            }
            return null;
          })
        )}

        {/* Neural nodes (glowing dots) */}
        {neurons.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="1.5"
            fill={colors.white}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ 
              duration: 1.5, 
              delay: 1.5 + i * 0.08,
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
          />
        ))}

        {/* Pulsing highlight */}
        <motion.circle
          cx="50"
          cy="45"
          r="8"
          fill="none"
          stroke={colors.rocketRed}
          strokeWidth="0.5"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.5, 2, 0.5], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>

      {/* Energy rings */}
      {[1, 2, 3].map((ring) => (
        <motion.div
          key={ring}
          style={{
            position: 'absolute',
            width: size * 0.5 + ring * 40,
            height: size * 0.5 + ring * 40,
            borderRadius: '50%',
            border: `1px solid ${colors.rocketRed}`,
            opacity: 0.3
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: [0.8, 1.2, 0.8],
            opacity: [0, 0.3, 0],
            rotate: ring % 2 === 0 ? 360 : -360
          }}
          transition={{ 
            duration: 4 + ring,
            delay: ring * 0.5,
            repeat: Infinity
          }}
        />
      ))}
    </div>
  );
};

export default BrainExplosion;


