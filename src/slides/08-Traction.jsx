import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb } from '../components/animations/ParticleField';
import { CountingNumber, RevealMask, Card3D, MorphingBlob } from '../components/animations/AdvancedAnimations';
import RocketLaunch from '../components/animations/RocketLaunch';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 08 - TRACTION
// More impactful, dramatic numbers
// ═══════════════════════════════════════════════════════════════

const TractionSlide = () => {
  const metrics = [
    {
      value: 3.2,
      prefix: '$',
      suffix: 'M',
      label: 'ARR',
      sublabel: '2024',
      growth: '+30% YoY'
    },
    {
      value: 650,
      prefix: '',
      suffix: '+',
      label: 'Enterprise Clients',
      sublabel: 'Active',
      growth: '+85 last quarter'
    },
    {
      value: 95,
      prefix: '',
      suffix: '%',
      label: 'Net Retention',
      sublabel: 'NRR',
      growth: 'Best in class'
    },
    {
      value: 18,
      prefix: '$',
      suffix: 'K',
      label: 'Avg Contract',
      sublabel: 'ACV',
      growth: '+15% YoY'
    }
  ];

  const logos = [
    'Banco Estado', 'Claro', 'Movistar', 'Falabella',
    'LATAM Airlines', 'Sodimac', 'BCI', 'Cencosud'
  ];

  return (
    <Slide
      id="traction"
      background="radial-gradient(ellipse at 50% 30%, #150810 0%, #0A0A0F 50%, #050508 100%)"
    >
      {/* Background effect */}
      <motion.div
        style={{ position: 'absolute', top: '5%', right: '10%', opacity: 0.15 }}
      >
        <MorphingBlob size={500} color={colors.rocketRed} opacity={0.2} speed={15} />
      </motion.div>

      <GlowOrb size={500} color={colors.rocketRed} x="50%" y="30%" blur={200} opacity={0.12} />

      <SlideContent>
        {/* Header - Restored Animation & Compact Layout */}
        <div style={{ textAlign: 'center', marginBottom: 20, position: 'relative', zIndex: 20 }}>
          <motion.span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.rocketRed,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: 5,
              display: 'block'
            }}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            THE VELOCITY
          </motion.span>

          <motion.h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', // Slightly smaller max
              fontWeight: 800,
              color: colors.white,
              margin: 0
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hypergrowth Is <span style={{ color: colors.rocketRed }}>Not an Accident</span>
          </motion.h2>
        </div>

        {/* Big metrics - dramatic & compact */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 25, alignItems: 'center' }}>
          {/* Left Column - Metrics */}
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 15,
              marginBottom: 20
            }}>
              {metrics.map((metric, i) => (
                <Card3D key={i} intensity={10}>
                  <motion.div
                    style={{
                      padding: '20px 15px', // Reduced padding
                      background: `linear-gradient(180deg, ${colors.rocketRed}12 0%, ${colors.dark700} 100%)`,
                      borderRadius: 20,
                      border: `1px solid ${colors.rocketRed}30`,
                      position: 'relative',
                      overflow: 'hidden',
                      textAlign: 'center'
                    }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    whileHover={{
                      borderColor: colors.rocketRed + '60',
                      boxShadow: `0 0 60px ${colors.rocketRed}20`
                    }}
                  >
                    {/* Value */}
                    <motion.div
                      style={{
                        fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', // Reduced font size
                        fontWeight: 900,
                        color: colors.white,
                        marginBottom: 4,
                        lineHeight: 1,
                        textShadow: `0 0 40px ${colors.rocketRed}50`
                      }}
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', delay: 0.3 + (i * 0.1) }}
                    >
                      {metric.prefix}<CountingNumber value={metric.value} duration={2} decimals={metric.value < 10 ? 1 : 0} />{metric.suffix}
                    </motion.div>

                    {/* Label */}
                    <div style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: colors.white70,
                      marginBottom: 2
                    }}>
                      {metric.label}
                    </div>

                    {/* Growth indicator */}
                    <div style={{
                      fontSize: 9,
                      color: colors.rocketRed,
                      marginTop: 4,
                      fontWeight: 600
                    }}>
                      {metric.growth}
                    </div>
                  </motion.div>
                </Card3D>
              ))}
            </div>

            {/* Success metrics row - condensed */}
            <motion.div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 20,
                padding: '20px 30px',
                background: colors.dark700,
                borderRadius: 20,
                border: `1px solid ${colors.white10}`,
                marginBottom: 30
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              {[
                { value: '30k+', label: 'Hours saved/mo' },
                { value: '$500K+', label: 'Avg savings' },
                { value: '27x', label: 'ROI' }
              ].map((item, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <motion.span
                    style={{
                      fontSize: 20,
                      fontWeight: 900,
                      color: colors.rocketRed,
                      display: 'block'
                    }}
                  >
                    {item.value}
                  </motion.span>
                  <span style={{ fontSize: 10, color: colors.white50 }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Rocket Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ height: '100%', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <RocketLaunch />
          </motion.div>
        </div>

        {/* Success metrics row */}


        {/* Client logos */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 15
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
        >
          <span style={{
            fontSize: 11,
            color: colors.white30,
            width: '100%',
            textAlign: 'center',
            marginBottom: 10
          }}>
            Trusted by leading enterprises
          </span>
          {logos.map((logo, i) => (
            <motion.span
              key={i}
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: colors.white30,
                padding: '8px 16px',
                background: colors.white05,
                borderRadius: 8
              }}
              whileHover={{ color: colors.white, background: colors.white10 }}
            >
              {logo}
            </motion.span>
          ))}
        </motion.div>
      </SlideContent>
    </Slide>
  );
};

export default TractionSlide;
