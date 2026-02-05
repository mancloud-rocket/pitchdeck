import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// NAVIGATION - Progress indicator and keyboard navigation
// ═══════════════════════════════════════════════════════════════

export const Navigation = ({ 
  totalSlides, 
  currentSlide, 
  onNavigate,
  slideNames = [] 
}) => {
  const [showTooltip, setShowTooltip] = useState(null);

  return (
    <motion.nav
      className="no-print"
      style={{
        position: 'fixed',
        right: 30,
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        zIndex: 1000
      }}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      {Array.from({ length: totalSlides }, (_, i) => (
        <motion.button
          key={i}
          onClick={() => onNavigate(i)}
          onMouseEnter={() => setShowTooltip(i)}
          onMouseLeave={() => setShowTooltip(null)}
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            border: 'none',
            cursor: 'pointer',
            background: i === currentSlide 
              ? colors.rocketRed 
              : 'rgba(255,255,255,0.2)',
            boxShadow: i === currentSlide 
              ? `0 0 20px ${colors.rocketRedGlow}` 
              : 'none',
            transition: 'all 0.3s ease',
            position: 'relative'
          }}
          whileHover={{ scale: 1.3 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence>
            {showTooltip === i && slideNames[i] && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                style={{
                  position: 'absolute',
                  right: 25,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.8)',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  whiteSpace: 'nowrap',
                  fontWeight: 500
                }}
              >
                {slideNames[i]}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </motion.nav>
  );
};

// ═══════════════════════════════════════════════════════════════
// PROGRESS BAR - Top progress indicator
// ═══════════════════════════════════════════════════════════════

export const ProgressBar = ({ progress }) => (
  <motion.div
    className="no-print"
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: 3,
      background: 'rgba(255,255,255,0.1)',
      zIndex: 1000
    }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1 }}
  >
    <motion.div
      style={{
        height: '100%',
        background: `linear-gradient(90deg, ${colors.rocketRed}, ${colors.rocketRedLight})`,
        boxShadow: `0 0 20px ${colors.rocketRedGlow}`
      }}
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    />
  </motion.div>
);

// ═══════════════════════════════════════════════════════════════
// SLIDE COUNTER - Current slide number
// ═══════════════════════════════════════════════════════════════

export const SlideCounter = ({ current, total }) => (
  <motion.div
    className="no-print"
    style={{
      position: 'fixed',
      bottom: 30,
      right: 30,
      fontSize: 14,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.5)',
      fontFamily: 'var(--font-main)',
      zIndex: 1000
    }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1 }}
  >
    <span style={{ color: colors.rocketRed, fontSize: 18 }}>{String(current + 1).padStart(2, '0')}</span>
    <span style={{ margin: '0 8px' }}>/</span>
    <span>{String(total).padStart(2, '0')}</span>
  </motion.div>
);

// ═══════════════════════════════════════════════════════════════
// KEYBOARD HINT - Show controls hint
// ═══════════════════════════════════════════════════════════════

export const KeyboardHint = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="no-print"
          style={{
            position: 'fixed',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            fontSize: 12,
            color: 'rgba(255,255,255,0.4)',
            zIndex: 1000
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ delay: 2 }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <kbd style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '4px 8px',
              borderRadius: 4,
              fontSize: 11
            }}>↑</kbd>
            <kbd style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '4px 8px',
              borderRadius: 4,
              fontSize: 11
            }}>↓</kbd>
            Navigate
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <kbd style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '4px 8px',
              borderRadius: 4,
              fontSize: 11
            }}>Scroll</kbd>
            or use mouse
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Navigation;


