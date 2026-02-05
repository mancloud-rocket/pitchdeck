import { motion } from 'framer-motion';
import { colors } from '../../styles/theme';

// ═══════════════════════════════════════════════════════════════
// NEURAL BRAIN COMPONENT
// Cyber-human silhouette with active neural network
// ═══════════════════════════════════════════════════════════════

const NeuralBrain = () => {
    // Generate random nodes for the brain network
    const nodes = [...Array(15)].map((_, i) => ({
        cx: 45 + Math.random() * 30, // Confined to "brain" area roughly
        cy: 20 + Math.random() * 30,
        r: Math.random() * 1.5 + 0.5
    }));

    return (
        <svg
            viewBox="0 0 100 100"
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
            <defs>
                <clipPath id="head-clip">
                    <path d="M50,100 C20,100 10,70 10,50 C10,25 30,0 50,0 C75,0 95,20 95,50 C95,90 95,90 80,100 Z" />
                    {/* Rough profile or just use a mask image if possible. 
             Let's use a simplified head silhouette path. 
             */}
                    <path d="M50 10 C30 10 15 25 15 50 C15 75 35 90 50 90 L50 100 L60 100 L60 90 C80 85 90 70 90 50 C90 30 70 10 50 10 Z" />
                </clipPath>

                <radialGradient id="brain-glow" cx="0.6" cy="0.4" r="0.8">
                    <stop offset="0%" stopColor={colors.cyan} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={colors.dark900} stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Silhouette Outline */}
            <motion.path
                d="M35,90 Q15,85 15,50 Q15,15 50,15 Q85,15 85,50 Q85,75 75,90 L35,90"
                fill="url(#brain-glow)"
                stroke={colors.cyan}
                strokeWidth="0.5"
                strokeOpacity="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />

            {/* Cyber details on the face/head */}
            <motion.path
                d="M50,15 Q75,15 85,45"
                fill="none"
                stroke={colors.white}
                strokeWidth="0.5"
                strokeOpacity="0.3"
                strokeDasharray="2, 2"
            />

            {/* Neural Network Nodes */}
            {nodes.map((node, i) => (
                <motion.circle
                    key={i}
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill={colors.white}
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{
                        duration: Math.random() * 2 + 1,
                        repeat: Infinity,
                        delay: Math.random() * 2
                    }}
                />
            ))}

            {/* Animated Connections */}
            {[...Array(10)].map((_, i) => {
                const start = nodes[i % nodes.length];
                const end = nodes[(i + 1) % nodes.length];
                return (
                    <motion.line
                        key={`line-${i}`}
                        x1={start.cx}
                        y1={start.cy}
                        x2={end.cx}
                        y2={end.cy}
                        stroke={colors.cyan}
                        strokeWidth="0.2"
                        strokeOpacity="0.4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 0], opacity: [0, 0.5, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 0.3
                        }}
                    />
                );
            })}

            {/* Scanning Eye/Lens Effect */}
            <motion.circle
                cx="28" // Approx eye position
                cy="48"
                r="3"
                fill="none"
                stroke={colors.rocketRed}
                strokeWidth="0.5"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.line
                x1="28" y1="48" x2="80" y2="48"
                stroke={`url(#scan-grad)`}
                strokeWidth="10"
                style={{ opacity: 0.2 }}
                animate={{ rotate: [0, 15, 0], opacity: [0, 0.3, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
            />

        </svg>
    );
};

export default NeuralBrain;
