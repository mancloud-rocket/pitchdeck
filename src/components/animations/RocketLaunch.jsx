import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// ROCKET LAUNCH COMPONENT
// High-energy takeoff animation
// ═══════════════════════════════════════════════════════════════

const RocketLaunch = ({ size = 400 }) => {
    return (
        <svg
            viewBox="0 0 100 200"
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
            preserveAspectRatio="xMidYMid meet"
        >
            <defs>
                <filter id="glow-flame" x="-50%" y="-20%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <linearGradient id="rocketBody" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={colors.rocketRed} />
                    <stop offset="50%" stopColor="#ff4d6a" />
                    <stop offset="100%" stopColor={colors.rocketRed} />
                </linearGradient>
            </defs>

            {/* ROCKET GROUP */}
            <motion.g
                initial={{ y: 50, rotate: -5 }}
                animate={{ y: [50, 40, 50], rotate: [-5, 5, -5] }}
                transition={{
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                }}
            >
                {/* Fins */}
                <path d="M30 140 L20 160 L40 150 Z" fill={colors.dark400} />
                <path d="M70 140 L80 160 L60 150 Z" fill={colors.dark400} />
                <path d="M50 140 L50 160" stroke={colors.dark400} strokeWidth="2" /> {/* Rear Fin */}

                {/* Body */}
                <ellipse cx="50" cy="110" rx="15" ry="50" fill="url(#rocketBody)" />

                {/* Window */}
                <circle cx="50" cy="90" r="6" fill={colors.dark900} stroke={colors.white} strokeWidth="1.5" />

                {/* Logo Mark */}
                <path d="M47 125 L50 120 L53 125 L50 130 Z" fill={colors.white} />

                {/* FLAMES */}
                <motion.g
                    style={{ transformOrigin: '50% 160px' }}
                    animate={{ scaleY: [0.8, 1.2, 0.9] }}
                    transition={{ duration: 0.2, repeat: Infinity }}
                >
                    {/* Core Flame */}
                    <path d="M40 155 Q50 200 60 155" fill={colors.gold} filter="url(#glow-flame)" opacity="0.9" />
                    {/* Outer Flame */}
                    <path d="M35 155 Q50 190 65 155" fill={colors.orange} filter="url(#glow-flame)" opacity="0.6" />
                </motion.g>
            </motion.g>

            {/* SPEED LINES / PARTICLES - Background */}
            {[...Array(10)].map((_, i) => (
                <motion.line
                    key={`line-${i}`}
                    x1={10 + Math.random() * 80}
                    y1={0}
                    x2={10 + Math.random() * 80}
                    y2={20}
                    stroke={colors.white}
                    strokeOpacity="0.1"
                    strokeWidth="0.5"
                    strokeDasharray="5 10"
                    initial={{ y: 200, opacity: 0 }}
                    animate={{ y: -50, opacity: [0, 1, 0] }}
                    transition={{
                        duration: 0.5 + Math.random(),
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random()
                    }}
                />
            ))}

            {/* SMOKE PARTICLES - Ejecting downwards */}
            {[...Array(15)].map((_, i) => (
                <motion.circle
                    key={`smoke-${i}`}
                    cx="50"
                    cy="160"
                    r={2 + Math.random() * 3}
                    fill={colors.white}
                    fillOpacity="0.2"
                    initial={{ scale: 0 }}
                    animate={{
                        cy: 220,
                        cx: 50 + (Math.random() - 0.5) * 40,
                        scale: [0.5, 2],
                        opacity: [0.6, 0]
                    }}
                    transition={{
                        duration: 1 + Math.random(),
                        repeat: Infinity,
                        ease: "easeOut",
                        delay: Math.random()
                    }}
                />
            ))}

        </svg>
    );
};

export default RocketLaunch;
