import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const { prefersReducedMotion } = useCursor();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-[#24161a]/60"
    >
      <motion.div
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#6A1627] via-[#9E2A3F] to-[#D48A96]"
      />
    </div>
  );
};
