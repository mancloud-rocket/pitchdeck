import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CountingNumber, RevealMask, Card3D } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 09 - BUSINESS MODEL
// How we make money - Rocketbot colors
// ═══════════════════════════════════════════════════════════════

const SuccessSlide = () => {
  const revenueStreams = [
    {
      icon: '📦',
      name: 'Platform License',
      percentage: '70%',
      desc: 'Annual SaaS subscriptions',
      pricing: 'Starting $15K/year'
    },
    {
      icon: '🤖',
      name: 'Bot Runtime',
      percentage: '20%',
      desc: 'Usage-based pricing',
      pricing: 'Scales with volume'
    },
    {
      icon: '🎓',
      name: 'Services',
      percentage: '10%',
      desc: 'Implementation & training',
      pricing: 'High-margin'
    }
  ];

  return (
    <Slide 
      id="business"
      background="linear-gradient(180deg, #0D1117 0%, #050508 100%)"
    >
      <GlowOrb size={400} color={colors.rocketRed} x="20%" y="40%" blur={150} opacity={0.08} />

      <SlideContent>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          {/* Left - Business Model */}
          <div>
            <motion.span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: colors.rocketRed,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginBottom: 20,
                display: 'block'
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Business Model
            </motion.span>

            <RevealMask delay={0.1} direction="up">
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                marginBottom: 30
              }}>
                <span style={{ color: colors.rocketRed }}>SaaS + Usage</span>
                <span style={{ display: 'block' }}>Recurring Revenue</span>
              </h2>
            </RevealMask>

            <motion.p
              style={{
                fontSize: 15,
                color: colors.white50,
                lineHeight: 1.7,
                marginBottom: 40
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Land with a pilot ($15K), expand as automation scales ($50K-200K+ annually). 
              Usage-based model aligns pricing with customer value.
            </motion.p>

            {/* Key metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
              {[
                { label: 'Avg. Contract Value', value: '$18K', sublabel: 'ACV' },
                { label: 'Gross Margin', value: '75%', sublabel: 'SaaS' },
                { label: 'LTV:CAC', value: '4:1', sublabel: 'Healthy' },
                { label: 'Payback Period', value: '14mo', sublabel: 'Improving' }
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  style={{
                    padding: 18,
                    background: colors.dark700,
                    borderRadius: 12,
                    border: `1px solid ${colors.white10}`
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.08) }}
                  whileHover={{ borderColor: colors.rocketRed + '30' }}
                >
                  <span style={{ fontSize: 10, color: colors.white40, display: 'block' }}>
                    {metric.label}
                  </span>
                  <span style={{ 
                    fontSize: 26, 
                    fontWeight: 800, 
                    color: colors.white,
                    display: 'block',
                    margin: '4px 0'
                  }}>
                    {metric.value}
                  </span>
                  <span style={{ fontSize: 10, color: colors.white30 }}>
                    {metric.sublabel}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Revenue streams */}
          <div>
            <motion.div
              style={{ marginBottom: 25 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span style={{ fontSize: 13, color: colors.white50 }}>Revenue Mix</span>
            </motion.div>

            {revenueStreams.map((stream, i) => (
              <Card3D key={i} intensity={8}>
                <motion.div
                  style={{
                    padding: 25,
                    background: colors.dark700,
                    borderRadius: 16,
                    border: `1px solid ${colors.white10}`,
                    marginBottom: 15,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 20
                  }}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  whileHover={{ borderColor: colors.rocketRed + '40' }}
                >
                  {/* Icon and percentage */}
                  <div style={{ textAlign: 'center', minWidth: 65 }}>
                    <span style={{ fontSize: 28, display: 'block', marginBottom: 8 }}>
                      {stream.icon}
                    </span>
                    <span style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: colors.rocketRed
                    }}>
                      {stream.percentage}
                    </span>
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <h4 style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: colors.white,
                      marginBottom: 6
                    }}>
                      {stream.name}
                    </h4>
                    <p style={{
                      fontSize: 13,
                      color: colors.white50,
                      lineHeight: 1.4,
                      marginBottom: 8
                    }}>
                      {stream.desc}
                    </p>
                    <span style={{
                      fontSize: 11,
                      color: colors.rocketRed,
                      padding: '3px 10px',
                      background: `${colors.rocketRed}15`,
                      borderRadius: 4
                    }}>
                      {stream.pricing}
                    </span>
                  </div>
                </motion.div>
              </Card3D>
            ))}

            {/* Expansion revenue note */}
            <motion.div
              style={{
                padding: '15px 20px',
                background: `linear-gradient(90deg, ${colors.rocketRed}10, transparent)`,
                borderLeft: `3px solid ${colors.rocketRed}`,
                borderRadius: '0 8px 8px 0',
                marginTop: 20
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <span style={{ fontSize: 13, color: colors.white70 }}>
                💡 <strong>40%</strong> of 2024 growth from existing customers expanding
              </span>
            </motion.div>
          </div>
        </div>
      </SlideContent>
    </Slide>
  );
};

export default SuccessSlide;
