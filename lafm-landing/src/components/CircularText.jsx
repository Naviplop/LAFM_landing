import { motion } from 'framer-motion';

const CircularText = () => {
  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.2, rotate: 360 }}
      transition={{ 
        opacity: { duration: 2 },
        rotate: { duration: 60, repeat: Infinity, ease: "linear" } 
      }}
    >
      <svg viewBox="0 0 500 500" className="w-[700px] h-[700px]">
        <defs>
          <path id="ringPath" d="M 250, 250 m -220, 0 a 220,220 0 1,1 440,0 a 220,220 0 1,1 -440,0" />
        </defs>
        <text fill="url(#grad)" className="text-[16px] font-light uppercase tracking-[15px]">
          <linearGradient id="grad">
            <stop offset="0%" stopColor="#4df0ff" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <textPath href="#ringPath">
            LAFM • SOFTWARE SOLUTIONS • INNOVATION • SCALABILITY • 
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
};

export default CircularText;