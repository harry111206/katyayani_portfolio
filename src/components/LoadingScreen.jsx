import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelloKittySvg } from './HelloKittyMascot';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 300);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center p-8 max-w-sm text-center">
        {/* Hello Kitty Animation */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6 p-4 rounded-full bg-blue-500/10 border border-blue-400/30 backdrop-blur-md"
        >
          <HelloKittySvg className="w-16 h-16 drop-shadow-lg" />
        </motion.div>

        {/* Title */}
        <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
          Katyayani Mishra
        </h1>
        <p className="text-sm text-blue-400 font-medium tracking-wide mb-6">
          AI & Data Analytics • IIT Patna
        </p>

        {/* Progress Bar */}
        <div className="w-64 bg-slate-800/80 rounded-full h-2 p-0.5 overflow-hidden border border-slate-700">
          <motion.div
            className="bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600 h-full rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        <span className="text-xs text-slate-400 mt-3 font-mono">
          Loading Portfolio {progress}%
        </span>
      </div>
    </motion.div>
  );
};
