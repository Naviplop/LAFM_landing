import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className }) => {
  // Variantes para los fragmentos del hexágono
  const fragmentVariants = {
    initial: { 
      x: 0, 
      y: 0, 
      rotate: 0, 
      opacity: 1,
      stroke: "#4df0ff" 
    },
    hover: (custom) => ({
      x: custom.x,
      y: custom.y,
      rotate: custom.r,
      opacity: 0.8,
      stroke: "#ffffff",
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }
    })
  };

  const fragments = [
    { d: "M200 20L360 112", x: 30, y: -30, r: 15 },   
    { d: "M360 112V288", x: 45, y: 0, r: -10 },      
    { d: "M360 288L200 380", x: 30, y: 30, r: 20 },   
    { d: "M200 380L40 288", x: -30, y: 30, r: -15 },  
    { d: "M40 288V112", x: 45, y: 0, r: 10 },       
    { d: "M40 112L200 20", x: -30, y: -30, r: -20 },  
  ];

  return (
    <motion.div 
      className={className}
      initial="initial"
      whileHover="hover"
      animate="initial" // Esto obliga a volver al estado inicial al salir del hover
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer overflow-visible">
        
        {/* FRAGMENTOS DEL HEXÁGONO */}
        {fragments.map((f, i) => (
          <motion.path
            key={i}
            d={f.d}
            stroke="#4df0ff"
            strokeWidth="4"
            strokeLinecap="round"
            custom={f}
            variants={fragmentVariants}
          />
        ))}

        {/* TEXTO LAFM: Centrado absoluto */}
        <motion.text 
          x="50%" 
          y="50%" 
          dominantBaseline="central" 
          textAnchor="middle" 
          fill="white"
          style={{ 
            fontFamily: '"Inter", sans-serif', 
            fontSize: '100px', 
            fontWeight: 950, 
            letterSpacing: '-4px',
            pointerEvents: 'none' // Evita que el texto interfiera con el hover del SVG
          }}
          variants={{
            initial: { 
              opacity: 0, 
              scale: 0.5, 
              filter: "blur(12px)" 
            },
            hover: { 
              opacity: 1, 
              scale: 1, 
              filter: "blur(0px)",
              transition: { 
                delay: 0.1, 
                duration: 0.4,
                ease: "easeOut" 
              }
            }
          }}
        >
          LAFM
        </motion.text>

        {/* GLOW DE FONDO (Opcional para dar profundidad) */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
    </motion.div>
  );
};

export default Logo;