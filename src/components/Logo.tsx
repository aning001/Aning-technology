import { motion } from 'framer-motion';

export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Abstract "A" shape with futuristic geometry */}
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" /> {/* orange-500 */}
            <stop offset="100%" stopColor="#fb923c" /> {/* orange-400 */}
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* The "A" structure */}
        <motion.path
          d="M20 80 L50 20 L80 80"
          stroke="url(#logo-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* The horizontal bar as a lightning/data pulse */}
        <motion.path
          d="M35 55 L65 55"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{ originX: "0.5" }}
        />

        {/* Decorative elements suggesting tech/circuits */}
        <motion.circle
          cx="50"
          cy="20"
          r="4"
          fill="#f97316"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
        />
        
        <motion.circle
          cx="20"
          cy="80"
          r="3"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: "spring" }}
        />
        
        <motion.circle
          cx="80"
          cy="80"
          r="3"
          fill="#fff"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.7, type: "spring" }}
        />

        {/* Outer glowing ring fragment */}
        <motion.path
          d="M10 50 A40 40 0 0 1 50 10"
          stroke="#f97316"
          strokeWidth="2"
          strokeDasharray="4 4"
          initial={{ rotate: 0, opacity: 0 }}
          animate={{ rotate: 360, opacity: 0.5 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50px", originY: "50px" }}
        />
      </svg>
    </div>
  );
}
