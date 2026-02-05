import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// ROBOTIC HAND COMPONENT
// Cybernetic hand interacting with data/light
// ═══════════════════════════════════════════════════════════════

const RoboticHand = () => {
    return (
        <svg
            viewBox="0 0 100 100"
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
            <defs>
                <linearGradient id="metalGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#444" />
                    <stop offset="50%" stopColor="#888" />
                    <stop offset="100%" stopColor="#222" />
                </linearGradient>
                <filter id="glow-joint">
                    <feGaussianBlur stdDeviation="0.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            {/* Arm/Wrist */}
            <motion.path
                d="M80 100 L70 70 L90 70 L100 100 Z"
                fill="url(#metalGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            />

            {/* Palm */}
            <motion.circle
                cx="80" cy="60" r="12"
                fill={colors.dark600}
                stroke={colors.white}
                strokeWidth="0.5"
            />

            {/* Fingers - Simplified Articulated */}
            {[0, 15, 30, 45].map((angle, i) => (
                <motion.g
                    key={i}
                    initial={{ rotate: 0 }}
                    animate={{ rotate: [0, -5, 0] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: '80px 60px' }}
                >
                    {/* Finger segments */}
                    <rect x="78" y="30" width="4" height="25" rx="2" fill="url(#metalGradient)" transform={`rotate(${-30 + angle} 80 60)`} />

                    {/* Finger tip glow */}
                    <circle cx={80 + Math.sin((-30 + angle) * Math.PI / 180) * 30} cy={60 - Math.cos((-30 + angle) * Math.PI / 180) * 30} r="1.5" fill={colors.cyan} filter="url(#glow-joint)" />
                </motion.g>
            ))}

            {/* Thumb */}
            <motion.g
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: '80px 60px' }}
            >
                <rect x="55" y="60" width="20" height="5" rx="2" fill="url(#metalGradient)" />
            </motion.g>

            {/* Floating Hologram Interaction */}
            <motion.circle
                cx="60" cy="50" r="5"
                fill={colors.rocketRed}
                opacity="0.8"
                animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.4, 0.8] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                filter="url(#glow-joint)"
            />
            <motion.circle
                cx="60" cy="50" r="15"
                fill="none"
                stroke={colors.rocketRed}
                strokeWidth="0.5"
                strokeDasharray="2 2"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />

        </svg>
    );
};

export default RoboticHand;
