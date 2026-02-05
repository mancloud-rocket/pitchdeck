import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { RevealMask } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 10 - ROADMAP / PROJECTIONS
// Fixed timeline - SVG based for perfect alignment
// ═══════════════════════════════════════════════════════════════

const milestones = [
  { year: '2024', revenue: '$3.2M', clients: '650', milestone: 'Current', status: 'complete' },
  { year: '2025', revenue: '$7M', clients: '1,200', milestone: 'AI Suite Launch', status: 'current' },
  { year: '2026', revenue: '$15M', clients: '2,000', milestone: 'Self-Healing Bots', status: 'future' },
  { year: '2027', revenue: '$30M', clients: '3,500', milestone: 'Series A', status: 'future' },
  { year: '2028', revenue: '$50M', clients: '6,000', milestone: 'Global Leadership', status: 'future' }
];

const RoadmapSlide = () => {
  return (
    <Slide
      id="roadmap"
      background="linear-gradient(180deg, #050508 0%, #0a0812 100%)"
    >
      <GlowOrb size={500} color={colors.rocketRed} x="70%" y="40%" blur={180} opacity={0.08} />

      <SlideContent>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: 15,
              display: 'block'
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            THE VISION
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800
            }}>
              To <span style={{ color: colors.rocketRed }}>$50M ARR</span>
              <span style={{ display: 'block' }}>And Beyond</span>
            </h2>
          </RevealMask>
        </div>

        {/* SVG Timeline - Perfect alignment */}
        <motion.div
          style={{ position: 'relative', height: 280, marginBottom: 40 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <svg viewBox="0 0 1000 280" style={{ width: '100%', height: '100%' }}>
            {/* Timeline line */}
            <motion.line
              x1="100"
              y1="140"
              x2="900"
              y2="140"
              stroke={`url(#lineGrad)`}
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            />

            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={colors.white30} />
                <stop offset="20%" stopColor={colors.rocketRed} />
                <stop offset="100%" stopColor={colors.rocketRed} />
              </linearGradient>
            </defs>

            {/* Milestones */}
            {milestones.map((m, i) => {
              const x = 100 + (i * 200);
              const isActive = m.status !== 'complete';
              const nodeColor = m.status === 'complete' ? colors.white40 : colors.rocketRed;
              const nodeSize = m.status === 'current' ? 14 : 10;

              return (
                <g key={i}>
                  {/* Top - Revenue */}
                  <motion.text
                    x={x}
                    y="45"
                    textAnchor="middle"
                    fill={isActive ? colors.white : colors.white50}
                    fontSize="32"
                    fontWeight="900"
                    fontFamily="Montserrat, sans-serif"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    style={{ filter: isActive ? `drop-shadow(0 0 20px ${colors.rocketRed}50)` : 'none' }}
                  >
                    {m.revenue}
                  </motion.text>
                  <motion.text
                    x={x}
                    y="70"
                    textAnchor="middle"
                    fill={colors.white40}
                    fontSize="12"
                    fontFamily="Montserrat, sans-serif"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                  >
                    {m.clients} clients
                  </motion.text>

                  {/* Node - exactly on line y=140 */}
                  <motion.circle
                    cx={x}
                    cy={140}
                    r={nodeSize}
                    fill={nodeColor}
                    stroke={colors.dark900}
                    strokeWidth="3"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', delay: 0.2 + (i * 0.1) }}
                    style={{ filter: isActive ? `drop-shadow(0 0 15px ${colors.rocketRed})` : 'none' }}
                  />

                  {/* Pulse for current */}
                  {m.status === 'current' && (
                    <>
                      <motion.circle
                        cx={x}
                        cy={140}
                        fill="none"
                        stroke={colors.rocketRed}
                        strokeWidth="2"
                        initial={{ r: nodeSize }}
                        animate={{ r: nodeSize + 20, opacity: [0.8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      <motion.circle
                        cx={x}
                        cy={140}
                        fill="none"
                        stroke={colors.rocketRed}
                        strokeWidth="1"
                        initial={{ r: nodeSize }}
                        animate={{ r: nodeSize + 35, opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      />
                    </>
                  )}

                  {/* Bottom - Year */}
                  <motion.text
                    x={x}
                    y="195"
                    textAnchor="middle"
                    fill={isActive ? colors.white : colors.white50}
                    fontSize="24"
                    fontWeight="800"
                    fontFamily="Montserrat, sans-serif"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                  >
                    {m.year}
                  </motion.text>

                  {/* Milestone badge */}
                  <motion.rect
                    x={x - 55}
                    y="210"
                    width="110"
                    height="24"
                    rx="12"
                    fill={isActive ? `${colors.rocketRed}25` : colors.white10}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                  />
                  <motion.text
                    x={x}
                    y="227"
                    textAnchor="middle"
                    fill={isActive ? colors.rocketRed : colors.white40}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Montserrat, sans-serif"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + (i * 0.1) }}
                  >
                    {m.milestone}
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Funding & Use of Funds */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr',
            gap: 30,
            padding: '30px 40px',
            background: colors.dark700,
            borderRadius: 24,
            border: `1px solid ${colors.rocketRed}20`
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          {/* Funding ask */}
          <div>
            <span style={{
              fontSize: 11,
              color: colors.white40,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              display: 'block',
              marginBottom: 15
            }}>
              Current Round
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 15, marginBottom: 10 }}>
              <span style={{
                fontSize: 48,
                fontWeight: 900,
                color: colors.rocketRed,
                textShadow: `0 0 30px ${colors.rocketRed}50`
              }}>
                $1.5M
              </span>
              <span style={{ fontSize: 18, color: colors.white50 }}>Bridge</span>
            </div>
            <span style={{ fontSize: 14, color: colors.white50 }}>
              → <strong style={{ color: colors.white }}>Series A</strong> planned 2027
            </span>
          </div>

          {/* Use of funds */}
          <div>
            <span style={{
              fontSize: 11,
              color: colors.white40,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              display: 'block',
              marginBottom: 15
            }}>
              Use of Funds
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'AI & Product Development', pct: '50%' },
                { label: 'Global Sales Expansion', pct: '35%' },
                { label: 'Operations & Talent', pct: '15%' }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                  <span style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: colors.white,
                    minWidth: 45
                  }}>
                    {item.pct}
                  </span>
                  <div style={{
                    flex: 1,
                    height: 8,
                    background: colors.white10,
                    borderRadius: 4,
                    overflow: 'hidden'
                  }}>
                    <motion.div
                      style={{
                        height: '100%',
                        background: colors.rocketRed,
                        borderRadius: 4
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: item.pct }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.9 + (i * 0.1) }}
                    />
                  </div>
                  <span style={{ fontSize: 12, color: colors.white50, minWidth: 150 }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Growth note */}
        <motion.div
          style={{
            marginTop: 20,
            textAlign: 'center',
            fontSize: 13,
            color: colors.white40
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <span style={{ color: colors.rocketRed, fontWeight: 700 }}>~100% YoY growth</span> — AI Suite + Global expansion
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default RoadmapSlide;
