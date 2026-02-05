import { motion } from 'framer-motion';
import { useState } from 'react';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// INTERACTIVE WORLD MAP - SVG with animated location points
// Premium tech-style map visualization
// ═══════════════════════════════════════════════════════════════

// Rocketbot presence locations with coordinates (normalized 0-100)
const locations = [
  // Latin America - Direct Operations
  { id: 'mx', name: 'Mexico', x: 18, y: 42, type: 'hq', clients: 85, country: 'México' },
  { id: 'co', name: 'Colombia', x: 24, y: 55, type: 'direct', clients: 120, country: 'Colombia' },
  { id: 'pe', name: 'Peru', x: 22, y: 62, type: 'direct', clients: 65, country: 'Perú' },
  { id: 'cl', name: 'Chile', x: 23, y: 78, type: 'hq', clients: 180, country: 'Chile' },
  { id: 'ar', name: 'Argentina', x: 26, y: 80, type: 'direct', clients: 75, country: 'Argentina' },
  { id: 'br', name: 'Brazil', x: 32, y: 62, type: 'direct', clients: 95, country: 'Brasil' },
  { id: 'ec', name: 'Ecuador', x: 21, y: 57, type: 'partner', clients: 25, country: 'Ecuador' },
  
  // Central America & Caribbean
  { id: 'pa', name: 'Panama', x: 21, y: 50, type: 'partner', clients: 18, country: 'Panamá' },
  { id: 'cr', name: 'Costa Rica', x: 19, y: 49, type: 'partner', clients: 22, country: 'Costa Rica' },
  { id: 'gt', name: 'Guatemala', x: 17, y: 46, type: 'partner', clients: 15, country: 'Guatemala' },
  { id: 'do', name: 'Dominican Rep', x: 24, y: 44, type: 'partner', clients: 12, country: 'Rep. Dominicana' },
  
  // North America
  { id: 'us', name: 'United States', x: 18, y: 36, type: 'expansion', clients: 45, country: 'USA' },
  
  // Europe
  { id: 'es', name: 'Spain', x: 47, y: 38, type: 'direct', clients: 55, country: 'España' },
  { id: 'pt', name: 'Portugal', x: 44, y: 39, type: 'partner', clients: 12, country: 'Portugal' },
  
  // Other LATAM
  { id: 'uy', name: 'Uruguay', x: 28, y: 77, type: 'partner', clients: 8, country: 'Uruguay' },
  { id: 'py', name: 'Paraguay', x: 28, y: 70, type: 'partner', clients: 6, country: 'Paraguay' },
  { id: 've', name: 'Venezuela', x: 25, y: 50, type: 'partner', clients: 10, country: 'Venezuela' },
  { id: 'bo', name: 'Bolivia', x: 25, y: 66, type: 'partner', clients: 8, country: 'Bolivia' },
  { id: 'hn', name: 'Honduras', x: 18, y: 47, type: 'partner', clients: 5, country: 'Honduras' },
];

// Connection lines between key hubs
const connections = [
  { from: 'cl', to: 'mx' },
  { from: 'cl', to: 'co' },
  { from: 'cl', to: 'ar' },
  { from: 'cl', to: 'br' },
  { from: 'cl', to: 'es' },
  { from: 'mx', to: 'us' },
  { from: 'co', to: 'pe' },
  { from: 'es', to: 'pt' },
];

export const WorldMap = ({ 
  width = '100%', 
  height = 500,
  showConnections = true,
  showLabels = true,
  interactive = true,
  animated = true
}) => {
  const [hoveredLocation, setHoveredLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const getLocationById = (id) => locations.find(l => l.id === id);

  const getTypeColor = (type) => {
    switch(type) {
      case 'hq': return colors.rocketRed;
      case 'direct': return colors.cyan;
      case 'partner': return colors.purple;
      case 'expansion': return colors.orange;
      default: return colors.white50;
    }
  };

  const getTypeSize = (type) => {
    switch(type) {
      case 'hq': return 14;
      case 'direct': return 10;
      case 'partner': return 7;
      case 'expansion': return 8;
      default: return 6;
    }
  };

  return (
    <div style={{ position: 'relative', width, height }}>
      <svg 
        viewBox="0 0 100 100" 
        style={{ 
          width: '100%', 
          height: '100%',
          overflow: 'visible'
        }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Glow filters */}
          <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1" result="blur"/>
            <feFlood floodColor={colors.rocketRed} floodOpacity="0.8"/>
            <feComposite in2="blur" operator="in"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur"/>
            <feFlood floodColor={colors.cyan} floodOpacity="0.8"/>
            <feComposite in2="blur" operator="in"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="glow-purple" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.6" result="blur"/>
            <feFlood floodColor={colors.purple} floodOpacity="0.8"/>
            <feComposite in2="blur" operator="in"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          {/* Gradient for connections */}
          <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors.rocketRed} stopOpacity="0.8"/>
            <stop offset="50%" stopColor={colors.cyan} stopOpacity="0.6"/>
            <stop offset="100%" stopColor={colors.rocketRed} stopOpacity="0.8"/>
          </linearGradient>

          {/* Animated dash pattern */}
          <linearGradient id="pulseGrad">
            <stop offset="0%" stopColor={colors.cyan} stopOpacity="0"/>
            <stop offset="50%" stopColor={colors.cyan} stopOpacity="1"/>
            <stop offset="100%" stopColor={colors.cyan} stopOpacity="0"/>
          </linearGradient>
        </defs>

        {/* World map outline - simplified continents */}
        <g opacity="0.15" fill="none" stroke={colors.white30} strokeWidth="0.3">
          {/* North America */}
          <path d="M5,25 Q15,20 25,22 L30,28 Q28,35 22,38 L15,42 Q8,38 5,30 Z"/>
          {/* South America */}
          <path d="M18,48 Q25,45 30,50 L35,60 Q32,72 28,82 L22,85 Q18,78 20,65 Z"/>
          {/* Europe */}
          <path d="M42,22 Q50,18 58,22 L55,35 Q50,38 45,36 Z"/>
          {/* Africa */}
          <path d="M45,40 Q55,38 60,45 L58,65 Q52,72 48,68 L45,55 Z"/>
          {/* Asia */}
          <path d="M58,18 Q75,15 90,25 L92,45 Q85,52 70,48 L62,35 Z"/>
          {/* Australia */}
          <path d="M78,60 Q88,58 92,65 L90,75 Q82,78 78,72 Z"/>
        </g>

        {/* Grid lines */}
        <g opacity="0.05" stroke={colors.white} strokeWidth="0.1">
          {[20, 40, 60, 80].map(y => (
            <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} />
          ))}
          {[20, 40, 60, 80].map(x => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="100" />
          ))}
        </g>

        {/* Connection lines */}
        {showConnections && connections.map((conn, i) => {
          const from = getLocationById(conn.from);
          const to = getLocationById(conn.to);
          if (!from || !to) return null;

          // Calculate curved path
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2 - 8; // curve upward

          return (
            <g key={`conn-${i}`}>
              {/* Base line */}
              <motion.path
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke="url(#connectionGrad)"
                strokeWidth="0.3"
                strokeOpacity="0.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5 + (i * 0.2) }}
              />
              
              {/* Animated pulse traveling along path */}
              {animated && (
                <motion.circle
                  r="0.5"
                  fill={colors.cyan}
                  filter="url(#glow-cyan)"
                  initial={{ offsetDistance: '0%' }}
                  animate={{ offsetDistance: '100%' }}
                  transition={{
                    duration: 3,
                    delay: 1 + (i * 0.5),
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                  style={{
                    offsetPath: `path("M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}")`,
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Location points */}
        {locations.map((loc, i) => {
          const isHovered = hoveredLocation === loc.id;
          const isSelected = selectedLocation === loc.id;
          const color = getTypeColor(loc.type);
          const size = getTypeSize(loc.type);
          const glowFilter = loc.type === 'hq' ? 'url(#glow-red)' : 
                            loc.type === 'direct' ? 'url(#glow-cyan)' : 'url(#glow-purple)';

          return (
            <g key={loc.id}>
              {/* Pulse ring animation for HQ */}
              {loc.type === 'hq' && animated && (
                <>
                  <motion.circle
                    cx={loc.x}
                    cy={loc.y}
                    fill="none"
                    stroke={color}
                    strokeWidth="0.2"
                    initial={{ r: size/10, opacity: 0.8 }}
                    animate={{ r: size/10 + 3, opacity: 0 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3
                    }}
                  />
                  <motion.circle
                    cx={loc.x}
                    cy={loc.y}
                    fill="none"
                    stroke={color}
                    strokeWidth="0.15"
                    initial={{ r: size/10, opacity: 0.6 }}
                    animate={{ r: size/10 + 5, opacity: 0 }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: i * 0.3 + 0.5
                    }}
                  />
                </>
              )}

              {/* Main point */}
              <motion.circle
                cx={loc.x}
                cy={loc.y}
                r={size / 10}
                fill={color}
                filter={glowFilter}
                style={{ cursor: interactive ? 'pointer' : 'default' }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: isHovered || isSelected ? 1.5 : 1, 
                  opacity: 1 
                }}
                transition={{
                  duration: 0.5,
                  delay: animated ? 0.8 + (i * 0.08) : 0,
                  type: 'spring',
                  stiffness: 200
                }}
                onMouseEnter={() => interactive && setHoveredLocation(loc.id)}
                onMouseLeave={() => interactive && setHoveredLocation(null)}
                onClick={() => interactive && setSelectedLocation(
                  selectedLocation === loc.id ? null : loc.id
                )}
              />

              {/* Inner glow */}
              <motion.circle
                cx={loc.x}
                cy={loc.y}
                r={size / 20}
                fill="white"
                opacity={0.8}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: animated ? 1 + (i * 0.08) : 0
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Hover tooltip */}
      {hoveredLocation && interactive && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            left: `${getLocationById(hoveredLocation)?.x}%`,
            top: `${getLocationById(hoveredLocation)?.y - 8}%`,
            transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${getTypeColor(getLocationById(hoveredLocation)?.type)}50`,
            borderRadius: 12,
            padding: '12px 18px',
            zIndex: 100,
            minWidth: 150
          }}
        >
          <div style={{ 
            fontSize: 14, 
            fontWeight: 700, 
            color: getTypeColor(getLocationById(hoveredLocation)?.type),
            marginBottom: 4
          }}>
            {getLocationById(hoveredLocation)?.country}
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'white' }}>
            {getLocationById(hoveredLocation)?.clients}+
          </div>
          <div style={{ fontSize: 11, color: colors.white50 }}>
            Active Clients
          </div>
          <div style={{ 
            fontSize: 10, 
            color: getTypeColor(getLocationById(hoveredLocation)?.type),
            marginTop: 6,
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            {getLocationById(hoveredLocation)?.type === 'hq' ? '🏢 Headquarters' :
             getLocationById(hoveredLocation)?.type === 'direct' ? '🎯 Direct Operations' :
             getLocationById(hoveredLocation)?.type === 'partner' ? '🤝 Partner Network' :
             '🚀 Expansion Market'}
          </div>
        </motion.div>
      )}

      {/* Legend */}
      {showLabels && (
        <motion.div
          style={{
            position: 'absolute',
            bottom: 20,
            left: 20,
            display: 'flex',
            gap: 20,
            fontSize: 11,
            color: colors.white50
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          {[
            { type: 'hq', label: 'HQ' },
            { type: 'direct', label: 'Direct' },
            { type: 'partner', label: 'Partner' },
            { type: 'expansion', label: 'Expansion' }
          ].map(item => (
            <div key={item.type} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: getTypeColor(item.type),
                boxShadow: `0 0 10px ${getTypeColor(item.type)}`
              }} />
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default WorldMap;


