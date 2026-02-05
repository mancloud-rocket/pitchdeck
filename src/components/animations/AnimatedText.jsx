import { motion } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════
// ANIMATED TEXT - Letter by letter reveal with stagger
// ═══════════════════════════════════════════════════════════════

export const AnimatedText = ({ 
  text, 
  className = '', 
  delay = 0,
  stagger = 0.03,
  as: Component = 'span',
  highlight = [],  // indices or words to highlight
  highlightColor = 'var(--rocket-red)'
}) => {
  const words = text.split(' ');
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: stagger, 
        delayChildren: delay 
      },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <Component className={className}>
      <motion.span
        style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.3em' }}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            variants={child}
            style={{ 
              display: 'inline-block',
              color: highlight.includes(idx) || highlight.includes(word) 
                ? highlightColor 
                : 'inherit'
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  );
};

// ═══════════════════════════════════════════════════════════════
// ANIMATED COUNTER - Counts up numbers with spring animation
// ═══════════════════════════════════════════════════════════════

export const AnimatedCounter = ({ 
  value, 
  suffix = '', 
  prefix = '',
  className = '',
  duration = 2
}) => {
  return (
    <motion.span 
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 10,
        delay: 0.2
      }}
    >
      {prefix}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {value}
      </motion.span>
      {suffix}
    </motion.span>
  );
};

// ═══════════════════════════════════════════════════════════════
// REVEAL TEXT - Mask reveal effect
// ═══════════════════════════════════════════════════════════════

export const RevealText = ({ 
  children, 
  className = '',
  delay = 0,
  direction = 'up' // up, down, left, right
}) => {
  const directions = {
    up: { y: '100%' },
    down: { y: '-100%' },
    left: { x: '100%' },
    right: { x: '-100%' }
  };

  return (
    <span 
      className={className}
      style={{ 
        display: 'inline-block', 
        overflow: 'hidden',
        verticalAlign: 'bottom'
      }}
    >
      <motion.span
        style={{ display: 'inline-block' }}
        initial={directions[direction]}
        whileInView={{ x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1],
          delay 
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

// ═══════════════════════════════════════════════════════════════
// TYPING TEXT - Typewriter effect
// ═══════════════════════════════════════════════════════════════

export const TypingText = ({ 
  text, 
  className = '',
  delay = 0,
  speed = 0.05
}) => {
  const letters = text.split('');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: speed,
        delayChildren: delay
      }
    }
  };

  const letter = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {letters.map((char, idx) => (
        <motion.span key={idx} variants={letter}>
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        style={{ 
          display: 'inline-block',
          width: '3px',
          height: '1em',
          background: 'var(--rocket-red)',
          marginLeft: '2px',
          verticalAlign: 'text-bottom'
        }}
      />
    </motion.span>
  );
};

export default AnimatedText;


