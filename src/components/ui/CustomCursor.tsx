import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

export const CustomCursor: React.FC = () => {
  const { variant, label, isEnabled } = useCursor();
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.5 });

  const dotX = useSpring(mouseX, { stiffness: 750, damping: 35, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 35, mass: 0.2 });

  useEffect(() => {
    if (!isEnabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [isEnabled, mouseX, mouseY, visible]);

  if (!isEnabled) return null;

  const isLabel = variant === 'label' && Boolean(label);
  const isPointer = variant === 'pointer';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Outer ring / contextual maroon badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isLabel ? 84 : isPointer ? 44 : 30,
          height: isLabel ? 32 : isPointer ? 44 : 30,
          borderRadius: isLabel ? 999 : 999,
          backgroundColor: isLabel
            ? 'rgba(106, 22, 39, 0.94)'
            : isPointer
              ? 'rgba(158, 42, 63, 0.14)'
              : 'rgba(8, 6, 7, 0)',
          borderColor: isLabel
            ? 'rgba(245, 239, 230, 0.35)'
            : isPointer
              ? 'rgba(196, 91, 110, 0.85)'
              : 'rgba(245, 239, 230, 0.35)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 flex items-center justify-center border backdrop-blur-[2px]"
      >
        <AnimatePresence mode="wait">
          {isLabel && label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#F5EFE6]"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision center dot */}
      {!isLabel && (
        <motion.div
          style={{
            x: dotX,
            y: dotY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: visible ? 1 : 0,
            scale: isPointer ? 0.55 : 1,
            backgroundColor: isPointer ? '#c45b6e' : '#f5efe6',
          }}
          transition={{ duration: 0.15 }}
          className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full"
        />
      )}
    </div>
  );
};
