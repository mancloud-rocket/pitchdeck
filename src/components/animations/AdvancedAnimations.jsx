import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// ANIMATED COUNTER - Real counting animation
// ═══════════════════════════════════════════════════════════════

export const CountingNumber = ({ 
  value, 
  duration = 2,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
  style = {}
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = Date.now();
          const numericValue = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            
            // Easing function (ease-out-expo)
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = numericValue * eased;
            
            setDisplayValue(current);
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  const formattedValue = displayValue.toFixed(decimals);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{formattedValue}{suffix}
    </span>
  );
};

// ═══════════════════════════════════════════════════════════════
// 3D CARD - Perspective tilt effect on hover
// ═══════════════════════════════════════════════════════════════

export const Card3D = ({ 
  children, 
  className = '',
  style = {},
  intensity = 15,
  glareEnabled = true
}) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateXValue = (mouseY / (rect.height / 2)) * -intensity;
    const rotateYValue = (mouseX / (rect.width / 2)) * intensity;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
    
    // Glare position
    const glareX = ((e.clientX - rect.left) / rect.width) * 100;
    const glareY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlarePosition({ x: glareX, y: glareY });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        perspective: 1000,
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
      
      {/* Glare effect */}
      {glareEnabled && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
            pointerEvents: 'none',
            opacity: rotateX !== 0 || rotateY !== 0 ? 1 : 0,
            transition: 'opacity 0.3s'
          }}
        />
      )}
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MORPHING BLOB - Organic animated shape
// ═══════════════════════════════════════════════════════════════

export const MorphingBlob = ({ 
  size = 300, 
  color = colors.rocketRed,
  opacity = 0.3,
  speed = 8,
  className = ''
}) => {
  const paths = [
    "M44.5,-76.3C57.1,-69.5,66.5,-55.8,73.8,-41.3C81.1,-26.8,86.3,-11.4,85.8,3.6C85.3,18.6,79.1,33.2,69.3,44.9C59.5,56.6,46.1,65.4,31.7,72.2C17.3,79,2,83.8,-13.8,82.9C-29.6,82,-45.9,75.4,-58.5,64.5C-71.1,53.6,-80,38.4,-83.3,22.3C-86.6,6.2,-84.3,-10.8,-77.8,-25.5C-71.3,-40.2,-60.6,-52.6,-47.5,-59.2C-34.4,-65.8,-18.9,-66.6,-2.1,-63.5C14.7,-60.4,31.9,-83.1,44.5,-76.3Z",
    "M43.3,-73.8C55.9,-67.2,65.8,-54.6,73.1,-40.8C80.4,-27,85.1,-12,84.7,2.6C84.3,17.2,78.8,31.4,70.1,43.1C61.4,54.8,49.5,64,36.2,70.4C22.9,76.8,8.2,80.4,-6.9,80.1C-22,79.8,-37.5,75.6,-50.3,67.2C-63.1,58.8,-73.2,46.2,-79.2,31.7C-85.2,17.2,-87.1,0.8,-83.8,-14.2C-80.5,-29.2,-72,-42.8,-60.5,-52.5C-49,-62.2,-34.5,-68,-20.4,-71.9C-6.3,-75.8,7.4,-77.8,20.4,-76.1C33.4,-74.4,45.7,-69.1,43.3,-73.8Z",
    "M39.9,-68.3C52.4,-61.8,63.8,-51.8,71.8,-39.3C79.8,-26.8,84.4,-11.8,83.6,2.8C82.8,17.4,76.6,31.6,67.5,43.4C58.4,55.2,46.4,64.6,32.9,71.3C19.4,78,4.4,82,-11.4,81.5C-27.2,81,-43.8,76,-56.2,66.1C-68.6,56.2,-76.8,41.4,-81.2,25.7C-85.6,10,-86.2,-6.6,-82.1,-21.9C-78,-37.2,-69.2,-51.2,-56.9,-58C-44.6,-64.8,-28.8,-64.4,-14.6,-64.2C-0.4,-64,12.2,-64,25.3,-68.3C38.4,-72.6,52.1,-81.2,39.9,-68.3Z"
  ];

  return (
    <motion.svg
      viewBox="0 0 200 200"
      style={{ width: size, height: size }}
      className={className}
    >
      <motion.path
        fill={color}
        fillOpacity={opacity}
        d={paths[0]}
        transform="translate(100 100)"
        animate={{
          d: paths
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }}
      />
    </motion.svg>
  );
};

// ═══════════════════════════════════════════════════════════════
// FLOATING ELEMENTS - Parallax floating animation
// ═══════════════════════════════════════════════════════════════

export const FloatingElement = ({ 
  children, 
  amplitude = 20,
  duration = 4,
  delay = 0,
  rotation = 5,
  className = '',
  style = {}
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotate: [-rotation, rotation, -rotation],
        scale: [1, 1.02, 1]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════
// REVEAL MASK - Cinematic reveal animation
// ═══════════════════════════════════════════════════════════════

export const RevealMask = ({ 
  children, 
  delay = 0,
  direction = 'up', // up, down, left, right
  duration = 0.8,
  className = '',
  style = {}
}) => {
  const getClipPath = () => {
    switch(direction) {
      case 'up': return ['inset(100% 0 0 0)', 'inset(0 0 0 0)'];
      case 'down': return ['inset(0 0 100% 0)', 'inset(0 0 0 0)'];
      case 'left': return ['inset(0 100% 0 0)', 'inset(0 0 0 0)'];
      case 'right': return ['inset(0 0 0 100%)', 'inset(0 0 0 0)'];
      default: return ['inset(100% 0 0 0)', 'inset(0 0 0 0)'];
    }
  };

  const [initial, animate] = getClipPath();

  return (
    <motion.div
      className={className}
      style={{ ...style, overflow: 'hidden' }}
      initial={{ clipPath: initial }}
      whileInView={{ clipPath: animate }}
      viewport={{ once: true }}
      transition={{ 
        duration, 
        delay,
        ease: [0.77, 0, 0.175, 1]
      }}
    >
      {children}
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAGNETIC BUTTON - Follows cursor when near
// ═══════════════════════════════════════════════════════════════

export const MagneticButton = ({ 
  children, 
  className = '',
  style = {},
  strength = 0.3
}) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
    >
      {children}
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════
// TEXT SCRAMBLE - Matrix-style text reveal
// ═══════════════════════════════════════════════════════════════

export const TextScramble = ({ 
  text, 
  className = '',
  style = {},
  duration = 1.5,
  delay = 0
}) => {
  const [displayText, setDisplayText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);
  const chars = '!<>-_\\/[]{}—=+*^?#_____';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          
          setTimeout(() => {
            let iteration = 0;
            const totalIterations = text.length * 3;
            
            const interval = setInterval(() => {
              setDisplayText(
                text
                  .split('')
                  .map((char, index) => {
                    if (index < iteration / 3) {
                      return char;
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                  })
                  .join('')
              );
              
              iteration++;
              
              if (iteration >= totalIterations) {
                setDisplayText(text);
                clearInterval(interval);
              }
            }, (duration * 1000) / totalIterations);
          }, delay * 1000);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [text, duration, delay, hasStarted]);

  return (
    <span ref={ref} className={className} style={{ ...style, fontFamily: 'monospace' }}>
      {displayText || text.split('').map(() => '_').join('')}
    </span>
  );
};

// ═══════════════════════════════════════════════════════════════
// STAGGER CONTAINER - Orchestrated children animations
// ═══════════════════════════════════════════════════════════════

export const StaggerContainer = ({ 
  children, 
  staggerDelay = 0.1,
  initialDelay = 0,
  className = '',
  style = {}
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: initialDelay
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ 
  children, 
  className = '',
  style = {}
}) => {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1]
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export default { 
  CountingNumber, 
  Card3D, 
  MorphingBlob, 
  FloatingElement, 
  RevealMask,
  MagneticButton,
  TextScramble,
  StaggerContainer,
  StaggerItem
};


