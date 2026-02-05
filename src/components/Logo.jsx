import { motion } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════
// ROCKETBOT LOGO - Animated SVG logo
// ═══════════════════════════════════════════════════════════════

export const Logo = ({ size = 40, animated = true, className = '' }) => {
  return (
    <motion.div
      className={className}
      style={{ display: 'flex', alignItems: 'center', gap: 12 }}
      initial={animated ? { opacity: 0, x: -20 } : false}
      animate={animated ? { opacity: 1, x: 0 } : false}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100"
        style={{ filter: 'drop-shadow(0 0 10px rgba(188, 0, 23, 0.5))' }}
      >
        <defs>
          <linearGradient id="logoRocketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5003A"/>
            <stop offset="100%" stopColor="#BC0017"/>
          </linearGradient>
        </defs>
        <motion.path 
          d="M50 10 L65 40 L60 45 L60 70 L55 80 L50 70 L45 80 L40 70 L40 45 L35 40 Z" 
          fill="url(#logoRocketGrad)"
          initial={animated ? { scale: 0.8, opacity: 0 } : false}
          animate={animated ? { scale: 1, opacity: 1 } : false}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        <motion.ellipse 
          cx="50" cy="35" rx="5" ry="8" 
          fill="#263238"
          initial={animated ? { scale: 0 } : false}
          animate={animated ? { scale: 1 } : false}
          transition={{ duration: 0.4, delay: 0.4 }}
        />
        {/* Flame */}
        <motion.path
          d="M43 70 Q50 90 57 70"
          fill="#FF6B35"
          animate={animated ? {
            d: [
              "M43 70 Q50 90 57 70",
              "M43 70 Q50 95 57 70",
              "M43 70 Q50 90 57 70"
            ]
          } : false}
          transition={{ duration: 0.3, repeat: Infinity }}
        />
      </svg>
      <span style={{ 
        fontWeight: 800, 
        fontSize: size * 0.6,
        letterSpacing: '-0.02em',
        color: 'white'
      }}>
        ROCKETBOT
      </span>
    </motion.div>
  );
};

// Compact version for slides
export const LogoMark = ({ size = 30 }) => (
  <motion.div
    className="no-print"
    style={{
      position: 'fixed',
      top: 30,
      left: 30,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }}
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.5 }}
  >
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <linearGradient id="miniLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5003A"/>
          <stop offset="100%" stopColor="#BC0017"/>
        </linearGradient>
      </defs>
      <path 
        d="M50 10 L65 40 L60 45 L60 70 L55 80 L50 70 L45 80 L40 70 L40 45 L35 40 Z" 
        fill="url(#miniLogoGrad)"
      />
      <ellipse cx="50" cy="35" rx="5" ry="8" fill="#263238"/>
    </svg>
    <span style={{ 
      fontWeight: 700, 
      fontSize: 14,
      color: 'rgba(255,255,255,0.7)',
      letterSpacing: '0.1em'
    }}>
      ROCKETBOT
    </span>
  </motion.div>
);

export default Logo;


