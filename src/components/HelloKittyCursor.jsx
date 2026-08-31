import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { HelloKittySvg } from './HelloKittyMascot';

export const HelloKittyCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Smooth springs for cursor lag physics
  const cursorX = useSpring(0, { stiffness: 450, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Check if desktop and non-touch
    const checkDevice = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isDesktop = window.innerWidth >= 768;
      setEnabled(!isTouch && isDesktop);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    if (enabled) {
      document.body.classList.add('custom-cursor-active');
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      document.body.classList.remove('custom-cursor-active');
    }

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-normal"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {/* Hello Kitty Follower Icon */}
      <motion.div
        className="relative flex items-center justify-center"
        animate={{
          scale: isClicking ? 0.8 : 1,
          rotate: isClicking ? -15 : 0
        }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      >
        <div className="bg-white/95 p-1 rounded-full border border-blue-400/60 shadow-lg shadow-blue-500/20 backdrop-blur-sm">
          <HelloKittySvg className="w-7 h-7 drop-shadow-sm" />
        </div>

        {/* Floating Bow sparkle effect on lag */}
        <motion.div 
          className="absolute -bottom-1 -right-1 text-[10px] select-none"
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ✨
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
