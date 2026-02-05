import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// SOLAR SYSTEM COMPONENT
// Concentric rings with orbiting elements representing the ecosystem
// ═══════════════════════════════════════════════════════════════

const OrbitRing = ({ radius, duration, delay = 0, opacity = 0.2, strokeWidth = 1, borderStyle = 'solid' }) => (
    <motion.circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke={colors.white}
        strokeOpacity={opacity}
        strokeWidth={strokeWidth}
        strokeDasharray={borderStyle === 'dashed' ? '1, 3' : 'none'}
        initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
        animate={{ rotate: 360, scale: 1, opacity: opacity }}
        transition={{
            rotate: { duration: duration * 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1.5, ease: "easeOut" },
            opacity: { duration: 1 }
        }}
    />
);

const Planet = ({ radius, duration, angle = 0, color, size = 3, label, delay = 0 }) => (
    <motion.g
        initial={{ rotate: angle, scale: 0 }}
        animate={{ rotate: angle + 360, scale: 1 }}
        transition={{
            rotate: { duration: duration, repeat: Infinity, ease: "linear", delay: 0 },
            scale: { duration: 0.8, delay: delay }
        }}
        style={{ transformOrigin: '50% 50%' }}
    >
        {/* The Group rotates around the center (50,50) */}
        {/* We position the planet at (50 + radius, 50) essentially */}

        <motion.g
            style={{ transform: `translate(${radius}px, 0)` }}
        >
            {/* Planet sphere */}
            <circle cx="50" cy="50" r={size / 2} fill={color}>
                <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Glow */}
            <circle cx="50" cy="50" r={size} fill={color} opacity="0.3" filter="url(#glow-planet)" />

            {/* Label - Counter rotated to stay upright */}
            <motion.g
                animate={{ rotate: -(angle + 360) }}
                transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: 0 }}
                style={{ transformOrigin: '50% 50%' }}
            >
                <text
                    x="50"
                    y="50"
                    dx={size + 2}
                    dy="1" // Center vertically
                    fill="white"
                    fontSize="2.5"
                    fontWeight="600"
                    style={{ textShadow: '0 0 4px rgba(0,0,0,0.8)' }}
                >
                    {label}
                </text>
            </motion.g>
        </motion.g>
    </motion.g>
);

const SolarSystem = () => {
    return (
        <svg
            viewBox="0 0 100 100"
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
            <defs>
                <filter id="glow-core" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-planet" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="1" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            {/* Central Core */}
            <motion.circle
                cx="50"
                cy="50"
                r="12"
                fill="url(#coreGradient)"
                filter="url(#glow-core)"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
            />
            <linearGradient id="coreGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={colors.rocketRed} />
                <stop offset="100%" stopColor="#800000" />
            </linearGradient>

            {/* Core Text */}
            <text x="50" y="49" textAnchor="middle" fill="white" fontSize="3.5" fontWeight="800">Rocketbot</text>
            <text x="50" y="53" textAnchor="middle" fill="white" fontSize="3" fontWeight="400" opacity="0.8">Universe</text>

            {/* Orbits */}
            <OrbitRing radius={20} duration={60} opacity={0.1} />
            <OrbitRing radius={28} duration={80} opacity={0.15} borderStyle="dashed" />
            <OrbitRing radius={38} duration={100} opacity={0.1} />
            <OrbitRing radius={45} duration={120} opacity={0.05} />

            {/* Planets */}
            {/* 1. Scale (Inner) */}
            <Planet radius={20} duration={25} angle={0} color={colors.cyan} label="Scale" delay={0.2} />

            {/* 2. Automate (Mid) */}
            <Planet radius={28} duration={35} angle={120} color={colors.rocketRedLight} label="Automate" delay={0.4} />

            {/* 3. Connect (Outer) */}
            <Planet radius={38} duration={45} angle={240} color={colors.purple} label="Connect" delay={0.6} />

            {/* 4. Analyze (Far Outer) */}
            <Planet radius={38} duration={40} angle={60} color={colors.orange} label="Analyze" delay={0.8} />

            {/* Particles dust */}
            {[...Array(15)].map((_, i) => (
                <motion.circle
                    key={`dust-${i}`}
                    cx="50"
                    cy="50"
                    r={Math.random() * 0.3}
                    fill="white"
                    opacity="0.3"
                    initial={{ rotate: Math.random() * 360, translateX: Math.random() * 10 + 15 }}
                    animate={{ rotate: Math.random() * 360 + 360 }}
                    transition={{ duration: Math.random() * 100 + 50, repeat: Infinity, ease: "linear" }}
                />
            ))}

        </svg>
    );
};

export default SolarSystem;
