import { motion } from 'framer-motion';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE - Base component for each slide with transitions
// ═══════════════════════════════════════════════════════════════

export const Slide = ({ 
  children, 
  className = '',
  background = colors.dark900,
  style = {},
  id
}) => {
  return (
    <section
      id={id}
      className={`slide ${className}`}
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background,
        scrollSnapAlign: 'start',
        scrollSnapStop: 'always',
        ...style
      }}
    >
      {children}
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════
// SLIDE CONTENT - Animated content wrapper
// ═══════════════════════════════════════════════════════════════

export const SlideContent = ({ 
  children, 
  className = '',
  style = {},
  delay = 0,
  stagger = true
}) => {
  return (
    <motion.div
      className={className}
      style={{
        width: '100%',
        maxWidth: '1400px',
        padding: 'var(--slide-padding)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 10,
        ...style
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={stagger ? {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15,
            delayChildren: delay
          }
        }
      } : undefined}
    >
      {children}
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════
// ANIMATED ELEMENTS - Pre-built animated wrappers
// ═══════════════════════════════════════════════════════════════

export const FadeUp = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    className={className}
    style={style}
    variants={{
      hidden: { opacity: 0, y: 60 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1],
          delay 
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export const FadeIn = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    className={className}
    style={style}
    variants={{
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: { 
          duration: 0.8, 
          delay 
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export const ScaleIn = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    className={className}
    style={style}
    variants={{
      hidden: { opacity: 0, scale: 0.8 },
      visible: { 
        opacity: 1, 
        scale: 1,
        transition: { 
          duration: 0.6, 
          ease: [0.34, 1.56, 0.64, 1],
          delay 
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export const SlideFromLeft = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    className={className}
    style={style}
    variants={{
      hidden: { opacity: 0, x: -100 },
      visible: { 
        opacity: 1, 
        x: 0,
        transition: { 
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1],
          delay 
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export const SlideFromRight = ({ children, delay = 0, className = '', style = {} }) => (
  <motion.div
    className={className}
    style={style}
    variants={{
      hidden: { opacity: 0, x: 100 },
      visible: { 
        opacity: 1, 
        x: 0,
        transition: { 
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1],
          delay 
        }
      }
    }}
  >
    {children}
  </motion.div>
);

export default Slide;


