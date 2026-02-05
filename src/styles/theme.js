// ═══════════════════════════════════════════════════════════════
// ROCKETBOT THEME - Design Tokens & Animation Configs
// ═══════════════════════════════════════════════════════════════

export const colors = {
  // Brand
  rocketRed: '#BC0017',
  rocketRedLight: '#E5003A',
  rocketRedGlow: 'rgba(188, 0, 23, 0.6)',

  // Dark Theme
  dark900: '#050508',
  dark800: '#0A0A0F',
  dark700: '#0D1117',
  dark600: '#161B22',
  dark500: '#21262D',
  dark400: '#30363D',

  // Accents
  cyan: '#00D4FF',
  cyanGlow: 'rgba(0, 212, 255, 0.5)',
  purple: '#A855F7',
  orange: '#FF6B35',
  gold: '#FFD700',

  // Neutrals
  white: '#FFFFFF',
  white90: 'rgba(255, 255, 255, 0.9)',
  white70: 'rgba(255, 255, 255, 0.7)',
  white50: 'rgba(255, 255, 255, 0.5)',
  white40: 'rgba(255, 255, 255, 0.4)',
  white30: 'rgba(255, 255, 255, 0.3)',
  white20: 'rgba(255, 255, 255, 0.2)',
  white15: 'rgba(255, 255, 255, 0.15)',
  white10: 'rgba(255, 255, 255, 0.1)',
  white05: 'rgba(255, 255, 255, 0.05)',
};

// Framer Motion Animation Variants
export const animations = {
  // Page transitions
  pageEnter: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  },

  // Staggered children
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  },

  // Fade up
  fadeUp: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  },

  // Fade in scale
  fadeInScale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }
  },

  // Slide from left
  slideLeft: {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  },

  // Slide from right
  slideRight: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  },

  // Number counter effect (for stats)
  countUp: {
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }
  },

  // Glow pulse
  glowPulse: {
    animate: {
      boxShadow: [
        '0 0 20px rgba(188, 0, 23, 0.3)',
        '0 0 60px rgba(188, 0, 23, 0.6)',
        '0 0 20px rgba(188, 0, 23, 0.3)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  },

  // Float animation
  float: {
    animate: {
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  },

  // Orbit rotation
  orbit: {
    animate: {
      rotate: 360,
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }
    }
  },

  // Draw SVG path
  drawPath: {
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 2, ease: 'easeInOut' }
  }
};

// Gradient backgrounds
export const gradients = {
  darkRadial: 'radial-gradient(ellipse at 50% 50%, #161B22 0%, #0A0A0F 50%, #050508 100%)',
  darkRadialRed: 'radial-gradient(ellipse at 30% 30%, rgba(188, 0, 23, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, rgba(188, 0, 23, 0.1) 0%, transparent 50%), linear-gradient(180deg, #0A0A0F 0%, #050508 100%)',
  darkRadialCyan: 'radial-gradient(ellipse at 70% 30%, rgba(0, 212, 255, 0.1) 0%, transparent 50%), linear-gradient(180deg, #0A0A0F 0%, #050508 100%)',
  redGlow: 'radial-gradient(ellipse at center, rgba(188, 0, 23, 0.3) 0%, transparent 70%)',
  cyanGlow: 'radial-gradient(ellipse at center, rgba(0, 212, 255, 0.2) 0%, transparent 70%)',
  deepSpace: 'linear-gradient(180deg, #020204 0%, #050508 100%)',
  neuralBlue: 'linear-gradient(135deg, #00D4FF 0%, #0055FF 100%)',
};

export default { colors, animations, gradients };

