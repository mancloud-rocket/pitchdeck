import { motion } from 'framer-motion';
import { useState } from 'react';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { RevealMask } from '../components/animations/AdvancedAnimations';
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
  // HQ - Chile (Santiago) - adjusted: down + left
  { id: 'cl', name: 'Chile', lat: -38, lng: -76, type: 'hq', label: 'HQ' },
  // Brazil (São Paulo)
  { id: 'br', name: 'Brasil', lat: -23.55, lng: -46.63, type: 'office', label: 'Office' },
  // Local presence
  { id: 'ar', name: 'Argentina', lat: -40, lng: -58.38, type: 'local' },  // down only
  { id: 'uy', name: 'Uruguay', lat: -40, lng: -52, type: 'local' },       // down + right
  { id: 'pe', name: 'Perú', lat: -12.04, lng: -77.03, type: 'local' },
  { id: 'co', name: 'Colombia', lat: 4.71, lng: -74.07, type: 'local' },
  { id: 'ec', name: 'Ecuador', lat: -0.18, lng: -78.47, type: 'local' },
  { id: 'mx', name: 'México', lat: 19.43, lng: -99.13, type: 'local' },
  { id: 'sv', name: 'El Salvador', lat: 13.69, lng: -89.19, type: 'local' },
  { id: 'gt', name: 'Guatemala', lat: 14.63, lng: -90.51, type: 'local' },
  { id: 'us', name: 'USA', lat: 37.77, lng: -122.42, type: 'local' },
  { id: 'es', name: 'España', lat: 40.42, lng: 2, type: 'local' },        // right
  // Clients
  { id: 'pt', name: 'Portugal', lat: 38.72, lng: -4, type: 'client' },    // right
  { id: 'fr', name: 'Francia', lat: 48.86, lng: 2.35, type: 'client' },
  { id: 'gb', name: 'UK', lat: 55, lng: -0.13, type: 'client' },          // up
  { id: 'ma', name: 'Marruecos', lat: 33.97, lng: -6.85, type: 'client' },
  { id: 'ae', name: 'Dubai', lat: 25.20, lng: 62, type: 'client' },       // right
  { id: 'in', name: 'India', lat: 19.08, lng: 80, type: 'client' },       // right
  // Partners
  { id: 'pa', name: 'Panamá', lat: 8.98, lng: -79.52, type: 'partner' },
  { id: 'cr', name: 'Costa Rica', lat: 9.93, lng: -84.09, type: 'partner' },
  { id: 've', name: 'Venezuela', lat: 10.48, lng: -66.90, type: 'partner' },
  { id: 'hn', name: 'Honduras', lat: 14.07, lng: -87.19, type: 'partner' },
  { id: 'ni', name: 'Nicaragua', lat: 12.11, lng: -86.27, type: 'partner' },
  { id: 'id', name: 'Indonesia', lat: 0, lng: 106.85, type: 'partner' },  // up
  { id: 'sg', name: 'Singapur', lat: 6, lng: 103.82, type: 'partner' },   // up
];

const locations = locationsRaw.map(loc => ({
  ...loc,
  ...toNorm(loc.lat, loc.lng)
}));

const getTypeColor = (type) => {
  switch(type) {
    case 'hq': return colors.rocketRed;
    case 'office': return '#FF6B35';
    case 'local': return '#FFFFFF';
    case 'client': return '#888888';
    case 'partner': return '#666666';
    default: return '#444444';
  }
};

const getTypeSize = (type) => {
  switch(type) {
    case 'hq': return 0.9;
    case 'office': return 0.7;
    case 'local': return 0.55;
    case 'client': return 0.4;
    case 'partner': return 0.4;
    default: return 0.35;
  }
};

const getTypeLabel = (type) => {
  switch(type) {
    case 'hq': return 'Headquarters';
    case 'office': return 'Office';
    case 'local': return 'Local Presence';
    case 'client': return 'Clients';
    case 'partner': return 'Partner';
    default: return '';
  }
};

const RankingSlide = () => {
  const [hoveredLocation, setHoveredLocation] = useState(null);
  
  const stats = [
    { value: '25+', label: 'Countries' },
    { value: '650+', label: 'Clients' },
    { value: '100+', label: 'Partners' },
    { value: '2', label: 'Offices' }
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
              <motion.span
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: 900,
                  color: colors.white,
                  lineHeight: 1,
                  textShadow: `0 0 40px ${colors.rocketRed}50`
                }}
              >
                #3
              </motion.span>
              <div>
                <span style={{ fontSize: 11, color: colors.white50, display: 'block' }}>Ranked</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: colors.white }}>Worldwide</span>
              </div>
            </motion.div>

            <RevealMask delay={0.2} direction="up">
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)', fontWeight: 800, margin: 0 }}>
                <span style={{ color: colors.rocketRed }}>#1 in Latin America</span>
                <span style={{ color: colors.white30, marginLeft: 12, fontSize: '0.65em' }}>• Expanding Globally</span>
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
              { type: 'local', label: 'Local' },
              { type: 'client', label: 'Client' },
              { type: 'partner', label: 'Partner' }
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

          <svg 
            viewBox="0 0 100 50" 
            style={{ 
              width: '100%', 
              height: '100%',
              maxHeight: '100%'
            }}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="glow-hq-map" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="0.3" result="blur"/>
                <feFlood floodColor={colors.rocketRed} floodOpacity="0.8"/>
                <feComposite in2="blur" operator="in"/>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.white} stopOpacity="0.1"/>
                <stop offset="100%" stopColor={colors.white} stopOpacity="0.04"/>
              </linearGradient>
            </defs>

            {/* World Map - Realistic silhouette from SVG */}
            <g 
              transform="translate(0, 50) scale(0.0078125, -0.00778)"
              fill="none" 
              stroke={colors.white} 
              strokeWidth="12" 
              strokeOpacity="0.18"
            >
              {/* North America & Greenland */}
              <path d="M4665 6398 c-94 -25 -136 -30 -290 -36 -200 -8 -220 -14 -264 -86 -35 -57 -67 -63 -179 -36 -112 27 -176 23 -249 -13 -51 -26 -116 -91 -145 -145 -15 -29 -78 -67 -140 -86 -27 -8 -22 -44 10 -76 36 -36 111 -52 201 -44 79 8 134 -7 156 -40 8 -12 40 -105 71 -207 63 -206 73 -230 117 -276 67 -71 134 -65 249 23 118 90 162 109 395 169 144 38 252 81 290 117 15 14 25 38 29 68 l6 47 59 6 c105 9 133 46 109 147 -24 107 -24 117 3 144 13 13 44 30 68 37 24 7 47 18 51 24 16 22 8 92 -13 119 -26 33 -60 34 -132 1 -75 -35 -95 -26 -138 60 -40 80 -78 115 -122 114 -18 -1 -81 -15 -142 -31z"/>
              {/* Europe, Asia, Middle East */}
              <path d="M9171 5935 c-35 -8 -112 -30 -172 -50 -59 -20 -172 -47 -251 -60 -161 -27 -236 -50 -298 -91 -35 -23 -44 -26 -48 -14 -9 28 -69 76 -109 88 -99 30 -166 9 -303 -94 -136 -102 -157 -109 -500 -149 -118 -13 -234 -27 -257 -30 l-41 -6 1 35 c1 49 -28 85 -93 118 -114 57 -296 58 -486 3 -149 -44 -396 -156 -486 -222 -112 -81 -122 -192 -23 -253 l33 -20 -37 -38 c-20 -21 -52 -57 -72 -80 -60 -71 -105 -57 -206 63 -74 88 -113 115 -168 115 -61 0 -69 -14 -63 -113 6 -93 29 -150 76 -188 l29 -24 -38 -36 c-44 -40 -49 -68 -23 -123 26 -53 14 -77 -71 -135 -83 -58 -105 -89 -105 -153 0 -55 29 -103 76 -125 l35 -17 -33 -12 c-23 -8 -32 -17 -31 -30 3 -30 -49 -125 -136 -248 -145 -204 -187 -330 -178 -531 8 -190 64 -335 179 -460 119 -130 192 -140 391 -54 39 17 97 33 128 36 53 5 58 4 74 -21 24 -36 68 -58 121 -59 40 0 44 -2 38 -20 -12 -37 -5 -204 10 -264 9 -32 30 -93 47 -134 45 -104 45 -197 0 -369 -42 -159 -49 -259 -27 -370 29 -142 82 -240 203 -373 44 -49 78 -101 108 -163 64 -134 123 -172 222 -145 98 26 158 87 220 221 60 131 84 173 148 255 83 107 95 133 111 240 15 99 23 112 116 166 85 50 106 159 58 309 -52 163 -29 245 126 455 49 67 106 152 126 191 46 87 96 235 100 294 l3 45 -90 -3 c-81 -3 -93 -1 -125 20 -19 13 -50 45 -70 70 -39 52 -154 257 -148 263 2 2 35 -46 73 -108 88 -142 103 -157 155 -157 73 0 338 117 437 192 93 71 131 197 83 276 -24 39 -24 39 109 7 267 -65 365 -176 431 -487 23 -108 40 -142 79 -158 38 -15 70 -8 110 25 39 33 50 71 60 199 10 117 32 170 93 221 71 60 171 74 246 36 54 -28 109 -95 120 -145 l8 -41 45 2 45 2 58 -99 c31 -55 62 -103 68 -106 6 -4 17 1 25 12 13 18 15 17 38 -12 28 -36 89 -64 141 -64 63 0 119 43 149 112 21 52 19 87 -9 141 -16 32 -19 47 -11 47 22 0 64 59 70 98 14 84 36 111 156 195 80 55 114 94 146 165 64 138 43 312 -52 428 -41 49 -42 54 -15 54 49 0 78 -29 119 -113 58 -123 122 -167 190 -132 51 26 62 61 60 189 -3 142 2 151 119 210 99 50 142 90 172 159 44 98 36 212 -20 301 l-29 45 27 20 c42 30 134 57 277 81 71 12 147 29 168 36 22 8 43 14 47 14 4 0 -8 -30 -27 -66 -78 -147 -43 -290 86 -347 53 -23 98 -17 141 20 42 35 56 65 76 164 35 174 69 204 270 239 135 23 212 56 249 104 70 93 27 213 -97 266 -49 21 -59 22 -257 15 -170 -6 -221 -4 -291 9 -153 29 -391 95 -601 166 -114 39 -220 70 -238 70 -47 0 -71 -30 -71 -90 0 -49 0 -49 -36 -56 -83 -15 -289 14 -574 81 -102 24 -223 51 -270 60 -119 24 -357 29 -439 10z"/>
              {/* North America mainland, Central America */}
              <path d="M1535 5856 c-27 -13 -61 -35 -74 -49 -31 -34 -22 -46 73 -93 l71 -35 -145 5 c-80 3 -266 8 -415 12 -230 5 -282 9 -355 27 -117 30 -310 29 -424 -2 -149 -40 -285 -119 -233 -136 6 -2 52 -16 102 -30 102 -31 100 -38 -20 -53 -124 -17 -145 -58 -76 -154 26 -36 38 -62 35 -75 -5 -17 4 -22 62 -40 l67 -20 -86 -74 c-48 -41 -87 -77 -87 -82 0 -17 60 -29 133 -25 74 5 85 9 260 96 100 50 199 96 219 102 63 19 167 14 239 -12 164 -60 375 -252 458 -415 19 -39 46 -126 72 -239 49 -212 91 -339 165 -494 76 -159 174 -321 193 -318 21 4 33 70 28 146 -3 34 -3 62 -2 62 2 0 16 -37 31 -82 84 -258 137 -313 399 -418 253 -102 296 -132 369 -258 64 -112 102 -142 178 -142 24 0 50 4 58 10 20 12 30 -5 30 -53 0 -44 -5 -54 -75 -162 -73 -111 -96 -178 -102 -300 -9 -164 26 -266 142 -420 95 -127 117 -177 123 -289 5 -111 -11 -198 -80 -421 -178 -578 -254 -1073 -190 -1235 29 -74 73 -125 136 -158 70 -37 188 -38 256 -3 49 25 90 59 90 74 0 5 -16 27 -36 49 -45 50 -63 92 -71 168 -8 80 9 160 67 310 27 69 55 150 62 179 14 54 14 54 66 67 98 25 205 96 276 183 23 27 62 65 87 85 101 77 182 196 229 336 29 87 56 113 164 155 189 74 246 147 271 349 17 138 26 162 100 251 69 84 83 111 91 168 12 85 -57 182 -166 236 -30 15 -99 45 -154 66 -120 47 -163 84 -254 219 -82 122 -127 156 -307 227 -165 65 -175 70 -262 136 -57 44 -82 57 -119 61 -26 3 -55 13 -65 23 -34 34 -85 17 -170 -58 -69 -61 -107 -78 -156 -68 -55 10 -90 53 -99 123 -10 82 -18 98 -84 164 -50 49 -60 65 -60 93 0 24 6 37 20 45 42 22 13 74 -48 86 -22 4 -52 -1 -92 -15 -82 -30 -128 -25 -156 16 -32 48 -49 149 -34 203 22 83 105 126 194 101 88 -24 147 -101 197 -256 25 -78 40 -108 69 -137 42 -43 94 -57 136 -36 46 22 51 42 22 77 -62 73 -63 176 -5 293 38 77 391 541 449 591 41 35 84 35 172 2 89 -33 127 -33 168 4 28 25 32 35 32 78 0 88 -63 153 -163 169 -29 5 -38 10 -29 15 17 12 83 30 136 39 42 7 44 6 62 -29 36 -71 101 -111 181 -111 89 0 154 60 130 121 -16 44 -129 186 -199 250 -55 51 -171 134 -258 185 -16 9 -10 13 40 29 59 19 160 78 185 108 18 23 7 35 -93 101 -110 73 -228 130 -349 171 -172 57 -253 70 -437 70 -157 0 -168 -1 -220 -26 -30 -14 -89 -51 -132 -81 -80 -58 -150 -84 -199 -73 -26 6 -29 11 -29 44 0 37 -22 77 -60 109 -35 30 -90 44 -199 52 -64 5 -164 20 -223 34 -141 34 -235 34 -303 2z"/>
              {/* Japan & Korea */}
              <path d="M10909 5074 c-11 -13 -14 -63 -15 -228 -2 -276 -23 -417 -72 -469 -18 -19 -53 -36 -108 -53 -45 -13 -97 -35 -115 -47 -99 -66 -102 -234 -4 -253 75 -14 256 107 307 205 24 45 28 65 28 130 0 98 12 116 87 131 74 16 103 45 103 102 -1 56 -16 74 -86 101 -44 17 -60 29 -62 45 -2 14 2 22 11 22 8 0 22 9 32 20 15 16 17 30 12 82 -9 90 -23 132 -57 168 -16 17 -28 36 -27 42 4 18 -19 19 -34 2z"/>
              {/* India region */}
              <path d="M10122 3125 c-75 -57 -121 -113 -101 -126 10 -7 23 1 44 25 38 44 105 97 115 91 4 -2 10 -17 13 -32 3 -16 22 -54 41 -87 40 -65 43 -83 20 -127 -12 -23 -14 -46 -9 -92 6 -58 5 -64 -19 -86 -17 -16 -41 -25 -76 -29 -130 -12 -259 102 -260 229 l0 47 45 6 c28 5 45 12 45 21 0 21 -10 23 -70 11 l-55 -11 -3 -43 c-5 -66 22 -142 69 -196 92 -104 245 -134 325 -64 38 34 49 72 35 123 -8 29 -6 44 11 81 23 54 20 71 -26 148 -19 31 -40 79 -46 106 -7 28 -18 50 -25 50 -7 0 -40 -20 -73 -45z"/>
              {/* Sri Lanka */}
              <path d="M9348 3074 c-13 -13 -9 -73 7 -104 8 -16 46 -54 85 -85 61 -49 74 -65 110 -142 43 -89 135 -200 192 -229 68 -35 138 -2 138 67 0 52 -53 153 -106 201 -25 24 -92 88 -148 144 -61 60 -120 109 -149 123 -51 25 -117 38 -129 25z"/>
              {/* Southeast Asia & Indonesia */}
              <path d="M10800 2848 c-93 -48 -89 -148 8 -189 130 -55 150 -68 218 -134 108 -106 168 -241 162 -367 l-3 -63 -30 43 c-77 110 -93 128 -135 150 -91 47 -160 18 -432 -179 -237 -173 -288 -221 -336 -318 -36 -74 -37 -77 -37 -190 1 -115 1 -117 48 -233 40 -100 47 -126 47 -186 0 -81 10 -94 83 -113 61 -15 151 -7 208 18 25 11 76 48 114 82 99 88 134 105 222 105 63 -1 83 -6 150 -39 67 -32 97 -57 210 -170 151 -152 165 -160 287 -153 86 5 161 31 204 71 57 53 86 157 85 307 -2 131 -26 230 -89 360 -44 90 -55 103 -213 260 -92 91 -181 184 -199 207 -46 59 -83 144 -89 207 l-6 55 58 3 c36 2 60 8 63 16 2 8 -7 12 -28 12 -18 0 -29 4 -25 10 14 22 43 7 96 -51 53 -56 59 -60 95 -57 47 4 71 38 60 84 -14 58 -271 276 -441 373 -104 60 -183 90 -252 97 -48 5 -65 2 -103 -18z"/>
              {/* South America */}
              <path d="M7640 2258 c-26 -13 -56 -40 -71 -63 -15 -22 -38 -43 -51 -46 -12 -3 -22 -11 -20 -18 1 -7 -12 -24 -29 -39 -55 -46 -61 -73 -54 -266 7 -213 10 -228 41 -266 53 -62 144 -28 186 69 11 25 35 107 55 181 27 108 36 161 40 265 8 201 -7 229 -97 183z"/>
              {/* Australia */}
              <path d="M12667 899 c-15 -11 -31 -38 -38 -62 -6 -23 -25 -58 -43 -77 -53 -57 -96 -122 -96 -146 0 -32 45 -64 89 -64 107 1 202 106 218 240 13 107 -58 166 -130 109z"/>
            </g>

            {/* Grid lines */}
            <g opacity="0.04" stroke={colors.white} strokeWidth="0.05">
              {[12.5, 25, 37.5].map(y => (
                <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} />
              ))}
              {[25, 50, 75].map(x => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="50" />
              ))}
            </g>

            {/* Connection lines from HQ */}
            {hqLocation && locations.filter(l => ['office', 'local'].includes(l.type)).map((loc, i) => {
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

                  {/* Permanent labels for HQ and Office */}
                  {(loc.type === 'hq' || loc.type === 'office') && (
                    <motion.g
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 }}
                    >
                      <text
                        x={loc.x + 1.2}
                        y={mapY + 0.3}
                        fill={colors.white}
                        fontSize="1.3"
                        fontWeight="700"
                        fontFamily="Montserrat, sans-serif"
                      >
                        {loc.name}
                      </text>
                      <text
                        x={loc.x + 1.2}
                        y={mapY + 1.5}
                        fill={color}
                        fontSize="0.9"
                        fontWeight="600"
                        fontFamily="Montserrat, sans-serif"
                      >
                        {loc.label}
                      </text>
                    </motion.g>
                  )}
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
          </svg>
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
