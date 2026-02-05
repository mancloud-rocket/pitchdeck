import { motion } from 'framer-motion';
import { Slide, SlideContent } from '../components/Slide';
import { GlowOrb, GridLines } from '../components/animations/ParticleField';
import { Card3D, RevealMask, StaggerContainer, StaggerItem } from '../components/animations/AdvancedAnimations';
import { colors } from '../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SLIDE 11 - THE TEAM
// Rocketbot colors
// ═══════════════════════════════════════════════════════════════

const TeamSlide = () => {
  const founders = [
    {
      name: 'J.J. Herrera',
      role: 'CEO & Co-founder',
      initials: 'JJ',
      bio: '20 years building tech in LATAM. Serial entrepreneur. Deep enterprise sales.',
      highlights: ['3 Exits', 'Enterprise Sales', '20yr Tech']
    },
    {
      name: 'David Cuello',
      role: 'CTO & Co-founder',
      initials: 'DC',
      bio: 'Coding since 12. 20 years building enterprise software. Platform architect.',
      highlights: ['20yr Engineering', 'AI/ML', 'Architect']
    },
    {
      name: 'Rafael Fuentes',
      role: 'CMO',
      initials: 'RF',
      bio: '20 years B2B marketing. 35K+ LinkedIn. Built GTM for multiple SaaS.',
      highlights: ['35K Followers', 'GTM Expert', 'B2B']
    }
  ];

  return (
    <Slide
      id="team"
      background="linear-gradient(135deg, #0D1117 0%, #050508 100%)"
    >
      <GridLines color="rgba(255, 255, 255, 0.015)" size={100} />
      <GlowOrb size={400} color={colors.rocketRed} x="50%" y="50%" blur={180} opacity={0.06} />

      <SlideContent>
        {/* Header */}
        <div style={{ marginBottom: 50 }}>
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
            THE ARCHITECTS
          </motion.span>

          <RevealMask delay={0.1} direction="up">
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800
            }}>
              <span style={{ color: colors.rocketRed }}>Built by Veterans.</span>
              <span style={{ display: 'block', color: colors.white }}>Driven by Vision.</span>
            </h2>
          </RevealMask>
        </div>

        {/* Founders grid */}
        <StaggerContainer staggerDelay={0.12} initialDelay={0.2}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 30,
            marginBottom: 40
          }}>
            {founders.map((founder, i) => (
              <StaggerItem key={i}>
                <Card3D intensity={12}>
                  <motion.div
                    style={{
                      padding: 35,
                      background: colors.dark700,
                      borderRadius: 24,
                      border: `1px solid ${colors.white10}`,
                      height: '100%',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    whileHover={{
                      borderColor: colors.rocketRed + '40',
                      y: -8
                    }}
                  >
                    {/* Top accent */}
                    <motion.div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: colors.rocketRed
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + (i * 0.1) }}
                    />

                    {/* Avatar */}
                    <motion.div
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${colors.rocketRed}40, ${colors.rocketRed}10)`,
                        border: `2px solid ${colors.rocketRed}50`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 28,
                        fontWeight: 900,
                        color: colors.rocketRed,
                        marginBottom: 20
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {founder.initials}
                    </motion.div>

                    {/* Role */}
                    <span style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: colors.rocketRed,
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      display: 'block',
                      marginBottom: 8
                    }}>
                      {founder.role}
                    </span>

                    {/* Name */}
                    <h3 style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: colors.white,
                      marginBottom: 15
                    }}>
                      {founder.name}
                    </h3>

                    {/* Bio */}
                    <p style={{
                      fontSize: 13,
                      color: colors.white50,
                      lineHeight: 1.6,
                      marginBottom: 20
                    }}>
                      {founder.bio}
                    </p>

                    {/* Highlights */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {founder.highlights.map((h, j) => (
                        <span
                          key={j}
                          style={{
                            fontSize: 10,
                            padding: '4px 10px',
                            background: `${colors.rocketRed}15`,
                            color: colors.rocketRed,
                            borderRadius: 6
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </Card3D>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {/* Team stats */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
            padding: '30px 60px',
            background: colors.white05,
            borderRadius: 20
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {[
            { value: '50+', label: 'Team Members' },
            { value: '8', label: 'Countries' },
            { value: '40%', label: 'Engineers' },
            { value: '60+', label: 'Years Combined' }
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <motion.span
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: colors.white,
                  display: 'block'
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.7 + (i * 0.1) }}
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

export default TeamSlide;
