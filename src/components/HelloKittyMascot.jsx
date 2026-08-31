import React from 'react';
import { motion } from 'framer-motion';

/**
 * Clean, custom SVG Hello Kitty vector element
 * Professional, high quality, vector illustration with signature red/pink bow, cute ears, and whiskers.
 */
export const HelloKittySvg = ({ className = "w-12 h-12", animated = true }) => {
  return (
    <svg 
      viewBox="0 0 120 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Head Outer Glow */}
      <circle cx="60" cy="52" r="42" fill="#3B82F6" fillOpacity="0.08" />
      
      {/* Ears */}
      {/* Left Ear */}
      <path 
        d="M 28 40 L 16 18 C 14 14 20 10 26 14 L 40 28 Z" 
        fill="#FFFFFF" 
        stroke="#1E293B" 
        strokeWidth="3.5" 
        strokeLinejoin="round"
      />
      {/* Right Ear */}
      <path 
        d="M 92 40 L 104 18 C 106 14 100 10 94 14 L 80 28 Z" 
        fill="#FFFFFF" 
        stroke="#1E293B" 
        strokeWidth="3.5" 
        strokeLinejoin="round"
      />
      
      {/* Head Base */}
      <ellipse 
        cx="60" 
        cy="52" 
        rx="42" 
        ry="32" 
        fill="#FFFFFF" 
        stroke="#1E293B" 
        strokeWidth="3.5"
      />
      
      {/* Eyes */}
      <ellipse cx="40" cy="52" rx="4" ry="5.5" fill="#1E293B" />
      <ellipse cx="80" cy="52" rx="4" ry="5.5" fill="#1E293B" />
      {/* Eye glints */}
      <ellipse cx="38.5" cy="50" rx="1.2" ry="1.8" fill="#FFFFFF" />
      <ellipse cx="78.5" cy="50" rx="1.2" ry="1.8" fill="#FFFFFF" />
      
      {/* Nose */}
      <ellipse cx="60" cy="58" rx="4.5" ry="3.2" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.2" />

      {/* Whiskers Left */}
      <path d="M 18 48 L 4 45" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M 16 54 L 2 54" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M 18 60 L 4 63" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />

      {/* Whiskers Right */}
      <path d="M 102 48 L 116 45" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M 104 54 L 118 54" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M 102 60 L 116 63" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />

      {/* Iconic Bow (Top Left Ear) */}
      <g transform="translate(74, 18) rotate(10)">
        {/* Bow Left Loop */}
        <ellipse cx="0" cy="0" rx="11" ry="8" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
        {/* Bow Right Loop */}
        <ellipse cx="18" cy="0" rx="11" ry="8" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
        {/* Bow Center */}
        <circle cx="9" cy="0" r="5.5" fill="#DC2626" stroke="#1E293B" strokeWidth="2.5" />
        {/* Bow Center Highlight */}
        <circle cx="7" cy="-2" r="1.5" fill="#FFFFFF" opacity="0.8" />
      </g>
    </svg>
  );
};

export const HelloKittyMascot = ({ label = "Hello!", position = "hero" }) => {
  return (
    <motion.div 
      className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-blue-200/80 shadow-lg shadow-blue-500/10 cursor-pointer group"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative">
        <motion.div
          animate={{ 
            rotate: [0, -8, 8, -4, 4, 0],
            y: [0, -3, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        >
          <HelloKittySvg className="w-10 h-10 drop-shadow-sm" />
        </motion.div>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
        </span>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Katyayani's Mascot</span>
          <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold">Playful</span>
        </div>
        <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
          {label}
        </span>
      </div>
    </motion.div>
  );
};
