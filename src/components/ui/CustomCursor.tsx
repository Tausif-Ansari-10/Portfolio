'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.innerWidth < 768) {
      return;
    }

    const moveCursor = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;

      if (!target) {
        return;
      }

      const skip = target.closest('[data-no-cursor]');
      const interactive = target.closest('button, a, .cursor-pointer');

      if (interactive && !skip) {
        const rect = (interactive as HTMLElement).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        cursorX.set(centerX + (event.clientX - centerX) * 0.15);
        cursorY.set(centerY + (event.clientY - centerY) * 0.15);
        setIsHovered(true);
      } else {
        cursorX.set(event.clientX);
        cursorY.set(event.clientY);
        setIsHovered(false);
      }

      setIsVisible(true);
    };

    window.addEventListener('pointermove', moveCursor, { passive: true });
    return () => window.removeEventListener('pointermove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full border border-cyan-400 pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
        opacity: isVisible ? 1 : 0,
      }}
      animate={{
        scale: isHovered ? 1.2 : 1,
        backgroundColor: isHovered
          ? 'rgba(34, 211, 238, 0.2)'
          : 'rgba(34, 211, 238, 0)',
        borderWidth: isHovered ? '1px' : '1.5px',
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 400, mass: 0.5 }}
    >
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-cyan-400 rounded-full"
        animate={{ scale: isHovered ? 0 : 1 }}
      />
    </motion.div>
  );
}
