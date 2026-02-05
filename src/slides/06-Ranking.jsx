import { motion } from 'framer-motion';
import { useState } from 'react';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { RevealMask } from '../components/animations/AdvancedAnimations';
import DottedMap from '../components/animations/DottedMap';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 06 - GLOBAL PRESENCE
// World map with normalized coordinates (0-100 system)
// ═══════════════════════════════════════════════════════════════

// Convert lat/lng to normalized coordinates (0-100)
// lng: -180 to 180 -> x: 0 to 100
// lat: 90 to -90 -> y: 0 to 100
// Offset applied to align points with SVG map paths
const MAP_OFFSET_X = -6; // shift points left
const MAP_OFFSET_Y = 6;  // shift points down
const toNorm = (lat, lng) => ({
  x: ((lng + 180) / 360) * 100 + MAP_OFFSET_X,
  y: ((90 - lat) / 180) * 100 + MAP_OFFSET_Y
});

const locationsRaw = [
  // ══════════════════════════════════════════════════════════════
  // HQ - Chile
  // ══════════════════════════════════════════════════════════════
  { id: 'cl', name: 'Chile', lat: -33.45, lng: -70.67, type: 'hq', label: 'HQ' },

  // ══════════════════════════════════════════════════════════════
  // Offices
  // ══════════════════════════════════════════════════════════════
  { id: 'ar', name: 'Argentina', lat: -34.60, lng: -58.38, type: 'office', label: 'Office' },
  { id: 'uy', name: 'Uruguay', lat: -34.90, lng: -56.19, type: 'office', label: 'Office' },
  { id: 'br', name: 'Brasil', lat: -23.55, lng: -46.63, type: 'office', label: 'Office' },
  { id: 'co', name: 'Colombia', lat: 4.71, lng: -74.07, type: 'office', label: 'Office' },
  { id: 'pe', name: 'Perú', lat: -12.04, lng: -77.03, type: 'office', label: 'Office' },
  { id: 'ec', name: 'Ecuador', lat: -0.18, lng: -78.47, type: 'office', label: 'Office' },
  { id: 'py', name: 'Paraguay', lat: -25.28, lng: -57.63, type: 'office', label: 'Office' },
  { id: 'mx', name: 'México', lat: 19.43, lng: -99.13, type: 'office', label: 'Office' },
  { id: 'us', name: 'Miami', lat: 25.76, lng: -80.19, type: 'office', label: 'Office' },
  { id: 'es', name: 'España', lat: 40.42, lng: -3.70, type: 'office', label: 'Office' },

  // ══════════════════════════════════════════════════════════════
  // Clients - Europe
  // ══════════════════════════════════════════════════════════════
  { id: 'ma', name: 'Marruecos', lat: 33.97, lng: -6.85, type: 'client' },
  { id: 'fr', name: 'Francia', lat: 48.86, lng: 2.35, type: 'client' },
  { id: 'be', name: 'Bélgica', lat: 50.85, lng: 4.35, type: 'client' },
  { id: 'gb', name: 'UK', lat: 51.51, lng: -0.13, type: 'client' },

  // ══════════════════════════════════════════════════════════════
  // Clients - Asia
  // ══════════════════════════════════════════════════════════════
  { id: 'sg', name: 'Singapur', lat: 1.35, lng: 103.82, type: 'client' },
  { id: 'id', name: 'Indonesia', lat: -6.21, lng: 106.85, type: 'client' },
  { id: 'tw', name: 'Taiwan', lat: 25.03, lng: 121.56, type: 'client' },
  { id: 'ae', name: 'UAE', lat: 24.45, lng: 54.37, type: 'client' },
  { id: 'in', name: 'India', lat: 20.59, lng: 78.96, type: 'client' },

  // ══════════════════════════════════════════════════════════════
  // Clients - Central America & Caribbean
  // ══════════════════════════════════════════════════════════════
  { id: 've', name: 'Venezuela', lat: 10.48, lng: -66.90, type: 'client' },
  { id: 'pa', name: 'Panamá', lat: 8.98, lng: -79.52, type: 'client' },
  { id: 'bo', name: 'Bolivia', lat: -16.29, lng: -63.59, type: 'client' },
  { id: 'cr', name: 'Costa Rica', lat: 9.93, lng: -84.09, type: 'client' },
  { id: 'gt', name: 'Guatemala', lat: 14.63, lng: -90.51, type: 'client' },
  { id: 'sv', name: 'El Salvador', lat: 13.69, lng: -89.19, type: 'client' },
  { id: 'hn', name: 'Honduras', lat: 14.07, lng: -87.19, type: 'client' },
  { id: 'ni', name: 'Nicaragua', lat: 12.11, lng: -86.27, type: 'client' },
  { id: 'bz', name: 'Belice', lat: 17.19, lng: -88.50, type: 'client' },
  { id: 'do', name: 'Rep. Dominicana', lat: 18.47, lng: -69.90, type: 'client' },
];

const locations = locationsRaw.map(loc => ({
  ...loc,
  ...toNorm(loc.lat, loc.lng)
}));

const getTypeColor = (type) => {
  switch (type) {
    case 'hq': return colors.rocketRed;
    case 'office': return '#FF6B35';
    case 'client': return '#888888';
    default: return '#444444';
  }
};

const getTypeSize = (type) => {
  switch (type) {
    case 'hq': return 0.9;
    case 'office': return 0.6;
    case 'client': return 0.4;
    default: return 0.35;
  }
};

const getTypeLabel = (type) => {
  switch (type) {
    case 'hq': return 'Headquarters';
    case 'office': return 'Office';
    case 'client': return 'Client';
    default: return '';
  }
};

const RankingSlide = () => {
  const [hoveredLocation, setHoveredLocation] = useState(null);

  const stats = [
    { value: '30+', label: 'Countries' },
    { value: '650+', label: 'Clients' },
    { value: '11', label: 'Offices' },
    { value: '#1', label: 'in LATAM' }
  ];

  const hoveredLoc = hoveredLocation ? locations.find(l => l.id === hoveredLocation) : null;
  const hqLocation = locations.find(l => l.type === 'hq');

  return (
    <Slide
      id="ranking"
      background="linear-gradient(180deg, #030305 0%, #0a0a12 100%)"
    >
      <GlowOrb size={500} color={colors.rocketRed} x="25%" y="65%" blur={200} opacity={0.08} />

      <SlideContent style={{ height: '100%', padding: '30px 50px', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 10,
          flexShrink: 0
        }}>
          <div>
            <motion.div
              style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 5 }}
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: colors.rocketRed,
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                whiteSpace: 'nowrap'
              }}>
                THE FOOTPRINT
              </div>
            </motion.div>

            <RevealMask delay={0.2} direction="up">
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)', fontWeight: 800, margin: 0, lineHeight: 1.1 }}>
                Dominate the <span style={{ color: colors.rocketRed }}>Region</span>.
                <br />
                <span style={{ color: colors.white }}>Conquer the World.</span>
              </h2>
            </RevealMask>
          </div>

          {/* Legend */}
          <motion.div
            style={{
              display: 'flex',
              gap: 16,
              fontSize: 10,
              color: colors.white50,
              padding: '8px 14px',
              background: colors.dark700,
              borderRadius: 8,
              border: `1px solid ${colors.white10}`
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {[
              { type: 'hq', label: 'HQ' },
              { type: 'office', label: 'Office' },
              { type: 'client', label: 'Client' }
            ].map(item => (
              <div key={item.type} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{
                  width: getTypeSize(item.type) * 10,
                  height: getTypeSize(item.type) * 10,
                  borderRadius: '50%',
                  background: getTypeColor(item.type),
                  boxShadow: item.type === 'hq' ? `0 0 6px ${getTypeColor(item.type)}` : 'none'
                }} />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* World Map Container */}
        <motion.div
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 0
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Hover tooltip */}
          {hoveredLoc && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                position: 'absolute',
                left: `${hoveredLoc.x}%`,
                top: `${hoveredLoc.y - 8}%`,
                transform: 'translate(-50%, -100%)',
                background: 'rgba(5,5,10,0.95)',
                backdropFilter: 'blur(10px)',
                border: `1px solid ${getTypeColor(hoveredLoc.type)}50`,
                borderRadius: 8,
                padding: '10px 16px',
                zIndex: 100,
                pointerEvents: 'none',
                whiteSpace: 'nowrap'
              }}
            >
              <div style={{
                fontSize: 14,
                fontWeight: 700,
                color: getTypeColor(hoveredLoc.type),
                marginBottom: 3
              }}>
                {hoveredLoc.name}
              </div>
              <div style={{ fontSize: 11, color: colors.white50 }}>
                {getTypeLabel(hoveredLoc.type)}
              </div>
            </motion.div>
          )}

          <DottedMap>


            {/* Connection lines from HQ */}
            {hqLocation && locations.filter(l => l.type === 'office').map((loc, i) => {
              const midX = (hqLocation.x + loc.x) / 2;
              const midY = Math.min(hqLocation.y, loc.y) / 2 - 3;

              return (
                <motion.path
                  key={`conn-${loc.id}`}
                  d={`M ${hqLocation.x} ${hqLocation.y / 2} Q ${midX} ${midY} ${loc.x} ${loc.y / 2}`}
                  fill="none"
                  stroke={colors.rocketRed}
                  strokeWidth="0.1"
                  strokeOpacity="0.25"
                  strokeDasharray="0.5,0.3"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.5 + (i * 0.05) }}
                />
              );
            })}

            {/* Location points */}
            {locations.map((loc, i) => {
              const color = getTypeColor(loc.type);
              const size = getTypeSize(loc.type);
              const isHovered = hoveredLocation === loc.id;
              // Convert y from 0-100 to 0-50 for viewBox
              const mapY = loc.y / 2;

              return (
                <g key={loc.id}>
                  {/* Pulse for HQ */}
                  {loc.type === 'hq' && (
                    <>
                      <motion.circle
                        cx={loc.x}
                        cy={mapY}
                        fill="none"
                        stroke={color}
                        strokeWidth="0.1"
                        initial={{ r: size, opacity: 0.6 }}
                        animate={{ r: size + 1.2, opacity: 0 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <motion.circle
                        cx={loc.x}
                        cy={mapY}
                        fill="none"
                        stroke={color}
                        strokeWidth="0.06"
                        initial={{ r: size, opacity: 0.3 }}
                        animate={{ r: size + 2, opacity: 0 }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                      />
                    </>
                  )}

                  {/* Hover ring */}
                  {isHovered && (
                    <circle
                      cx={loc.x}
                      cy={mapY}
                      r={size + 0.4}
                      fill="none"
                      stroke={color}
                      strokeWidth="0.12"
                      opacity="0.9"
                    />
                  )}

                  {/* Main dot */}
                  <motion.circle
                    cx={loc.x}
                    cy={mapY}
                    r={isHovered ? size * 1.4 : size}
                    fill={color}
                    filter={loc.type === 'hq' ? 'url(#glow-hq-map)' : 'none'}
                    style={{ cursor: 'pointer' }}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.6 + (i * 0.03),
                      type: 'spring'
                    }}
                    onMouseEnter={() => setHoveredLocation(loc.id)}
                    onMouseLeave={() => setHoveredLocation(null)}
                  />

                  {/* Inner glow for HQ/Office */}
                  {(loc.type === 'hq' || loc.type === 'office') && (
                    <motion.circle
                      cx={loc.x}
                      cy={mapY}
                      r={size / 2.5}
                      fill="white"
                      opacity={0.8}
                      style={{ pointerEvents: 'none' }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + (i * 0.03) }}
                    />
                  )}

                  {/* Labels now only appear via hover tooltip */}
                </g>
              );
            })}

            {/* Region label */}
            <motion.text
              x="28" y="42"
              fill={colors.white}
              fillOpacity="0.06"
              fontSize="3"
              fontWeight="900"
              fontFamily="Montserrat, sans-serif"
              letterSpacing="0.2em"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
            >
              LATAM
            </motion.text>
          </DottedMap>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 20,
            padding: '14px 40px',
            background: colors.dark700,
            borderRadius: 12,
            border: `1px solid ${colors.white10}`,
            flexShrink: 0,
            marginTop: 10
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <motion.span
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  color: i === 0 ? colors.rocketRed : colors.white,
                  display: 'block'
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.9 + (i * 0.08) }}
              >
                {stat.value}
              </motion.span>
              <span style={{
                fontSize: 11,
                color: colors.white50,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default RankingSlide;
