import { motion } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════
// ANIMATED ROCKET - Custom SVG rocket with animations
// ═══════════════════════════════════════════════════════════════

export const AnimatedRocket = ({ size = 200, className = '' }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <linearGradient id="rocketBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E8E8E8" />
          <stop offset="100%" stopColor="#CCCCCC" />
        </linearGradient>
        <linearGradient id="rocketRedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E5003A" />
          <stop offset="100%" stopColor="#BC0017" />
        </linearGradient>
        <linearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFAA00" />
          <stop offset="50%" stopColor="#FF6B35" />
          <stop offset="100%" stopColor="#BC0017" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Rocket body */}
      <motion.g
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Main body */}
        <path
          d="M100 20 C120 20 135 50 135 80 L135 130 L125 145 L75 145 L65 130 L65 80 C65 50 80 20 100 20"
          fill="url(#rocketBodyGrad)"
          stroke="#999"
          strokeWidth="1"
        />
        
        {/* Nose cone */}
        <path
          d="M100 20 C85 20 75 35 75 50 L125 50 C125 35 115 20 100 20"
          fill="url(#rocketRedGrad)"
        />
        
        {/* Window */}
        <circle cx="100" cy="75" r="15" fill="#263238" stroke="#666" strokeWidth="2"/>
        <circle cx="100" cy="75" r="10" fill="#0D1117"/>
        <ellipse cx="95" cy="72" rx="4" ry="3" fill="rgba(255,255,255,0.4)"/>
        
        {/* Side fins */}
        <path
          d="M65 115 L45 150 L65 140 Z"
          fill="url(#rocketRedGrad)"
        />
        <path
          d="M135 115 L155 150 L135 140 Z"
          fill="url(#rocketRedGrad)"
        />
        
        {/* Center fin */}
        <path
          d="M95 145 L100 160 L105 145 Z"
          fill="url(#rocketRedGrad)"
        />
        
        {/* Stripes */}
        <rect x="75" y="100" width="50" height="5" fill="url(#rocketRedGrad)" rx="2"/>
        <rect x="75" y="115" width="50" height="3" fill="url(#rocketRedGrad)" rx="1"/>
      </motion.g>
      
      {/* Animated flames */}
      <motion.g filter="url(#glow)">
        <motion.path
          d="M85 145 Q100 180 115 145 Q100 200 85 145"
          fill="url(#flameGrad)"
          animate={{ 
            d: [
              "M85 145 Q100 180 115 145 Q100 200 85 145",
              "M85 145 Q100 190 115 145 Q100 210 85 145",
              "M85 145 Q100 180 115 145 Q100 200 85 145"
            ],
            opacity: [0.9, 1, 0.9]
          }}
          transition={{ duration: 0.3, repeat: Infinity }}
        />
        <motion.path
          d="M90 150 Q100 170 110 150 Q100 185 90 150"
          fill="#FFDD00"
          animate={{ 
            d: [
              "M90 150 Q100 170 110 150 Q100 185 90 150",
              "M90 150 Q100 175 110 150 Q100 190 90 150",
              "M90 150 Q100 170 110 150 Q100 185 90 150"
            ]
          }}
          transition={{ duration: 0.2, repeat: Infinity }}
        />
      </motion.g>
    </motion.svg>
  );
};

// ═══════════════════════════════════════════════════════════════
// AI BRAIN - Neural network visualization
// ═══════════════════════════════════════════════════════════════

export const AIBrain = ({ size = 300, className = '' }) => {
  const nodes = [
    { cx: 50, cy: 30 }, { cx: 150, cy: 30 }, { cx: 250, cy: 30 },
    { cx: 30, cy: 100 }, { cx: 100, cy: 100 }, { cx: 200, cy: 100 }, { cx: 270, cy: 100 },
    { cx: 50, cy: 170 }, { cx: 150, cy: 170 }, { cx: 250, cy: 170 },
    { cx: 100, cy: 240 }, { cx: 200, cy: 240 },
    { cx: 150, cy: 280 }
  ];

  const connections = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
    [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9],
    [7, 10], [8, 10], [8, 11], [9, 11],
    [10, 12], [11, 12]
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 300 300" className={className}>
      <defs>
        <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Connections */}
      {connections.map(([from, to], i) => (
        <motion.line
          key={`conn-${i}`}
          x1={nodes[from].cx}
          y1={nodes[from].cy}
          x2={nodes[to].cx}
          y2={nodes[to].cy}
          stroke="url(#nodeGrad)"
          strokeWidth="2"
          strokeOpacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: i * 0.1 }}
        />
      ))}

      {/* Animated pulse along connections */}
      {connections.map(([from, to], i) => (
        <motion.circle
          key={`pulse-${i}`}
          r="3"
          fill="#00D4FF"
          filter="url(#nodeGlow)"
          initial={{ 
            cx: nodes[from].cx, 
            cy: nodes[from].cy,
            opacity: 0 
          }}
          animate={{ 
            cx: [nodes[from].cx, nodes[to].cx],
            cy: [nodes[from].cy, nodes[to].cy],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 1,
            delay: 2 + (i * 0.3),
            repeat: Infinity,
            repeatDelay: 3
          }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.g key={`node-${i}`}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="12"
            fill="url(#nodeGrad)"
            filter="url(#nodeGlow)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: i * 0.08,
              type: "spring",
              stiffness: 200
            }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="6"
            fill="#FFFFFF"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.3, 
              delay: 0.2 + (i * 0.08)
            }}
          />
        </motion.g>
      ))}
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════
// CIRCUIT LINES - Tech circuit pattern
// ═══════════════════════════════════════════════════════════════

export const CircuitLines = ({ width = 400, height = 200, className = '' }) => {
  return (
    <svg width={width} height={height} viewBox="0 0 400 200" className={className}>
      <defs>
        <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#BC0017" stopOpacity="0" />
          <stop offset="50%" stopColor="#BC0017" stopOpacity="1" />
          <stop offset="100%" stopColor="#BC0017" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Circuit paths */}
      {[
        "M0 50 H100 V100 H200 V50 H300 V150 H400",
        "M0 100 H50 V150 H150 V100 H250 V50 H350 H400",
        "M0 150 H80 V100 H180 V150 H280 V100 H380 H400"
      ].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--rocket-red)"
          strokeWidth="2"
          strokeOpacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: i * 0.3, ease: "easeInOut" }}
        />
      ))}
      
      {/* Animated pulse */}
      <motion.circle
        r="4"
        fill="var(--rocket-red)"
        filter="url(#glow)"
        animate={{
          cx: [0, 100, 100, 200, 200, 300, 300, 400],
          cy: [50, 50, 100, 100, 50, 50, 150, 150],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </svg>
  );
};

// ═══════════════════════════════════════════════════════════════
// GLOBE - Rotating earth visualization  
// ═══════════════════════════════════════════════════════════════

export const AnimatedGlobe = ({ size = 300, className = '' }) => {
  return (
    <div className={className} style={{ position: 'relative', width: size, height: size }}>
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <radialGradient id="globeGrad" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#1a4a6e" />
            <stop offset="50%" stopColor="#0D1117" />
            <stop offset="100%" stopColor="#050508" />
          </radialGradient>
          <radialGradient id="glowGrad" cx="50%" cy="50%">
            <stop offset="70%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0, 212, 255, 0.3)" />
          </radialGradient>
        </defs>
        
        {/* Globe base */}
        <circle cx="100" cy="100" r="80" fill="url(#globeGrad)" />
        
        {/* Latitude lines */}
        {[-40, -20, 0, 20, 40].map((lat, i) => (
          <motion.ellipse
            key={i}
            cx="100"
            cy={100 + lat}
            rx={80 * Math.cos(lat * Math.PI / 180)}
            ry="10"
            fill="none"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
          />
        ))}
        
        {/* Longitude lines */}
        {[0, 30, 60, 90, 120, 150].map((lon, i) => (
          <motion.ellipse
            key={i}
            cx="100"
            cy="100"
            rx={80 * Math.sin(lon * Math.PI / 180)}
            ry="80"
            fill="none"
            stroke="rgba(0, 212, 255, 0.15)"
            strokeWidth="1"
            transform={`rotate(${lon} 100 100)`}
          />
        ))}
        
        {/* Atmosphere glow */}
        <circle cx="100" cy="100" r="85" fill="url(#glowGrad)" />
      </motion.svg>
      
      {/* Location dots */}
      {[
        { x: 35, y: 40, label: 'Mexico' },
        { x: 30, y: 60, label: 'Colombia' },
        { x: 25, y: 75, label: 'Chile' },
        { x: 60, y: 35, label: 'Spain' }
      ].map((loc, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: `${loc.x}%`,
            top: `${loc.y}%`,
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: 'var(--rocket-red)',
            boxShadow: '0 0 20px var(--rocket-red)'
          }}
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ 
            duration: 2, 
            delay: i * 0.3, 
            repeat: Infinity 
          }}
        />
      ))}
    </div>
  );
};

export default { AnimatedRocket, AIBrain, CircuitLines, AnimatedGlobe };


