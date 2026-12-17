import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

interface OdometerNumberProps {
  value: number;
  suffix?: string;
  className?: string;
  delay?: number;
}

const DIGITS_STRIP = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
];

export const OdometerNumber: React.FC<OdometerNumberProps> = ({
  value,
  suffix = '',
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const { prefersReducedMotion } = useCursor();

  const digits = String(value).split('').map(Number);

  if (prefersReducedMotion) {
    return (
      <span
        ref={ref}
        style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
        className={`inline-flex items-center leading-[1.15em] ${className}`}
      >
        <span>{value}</span>
        {suffix && <span className="whitespace-pre leading-[1.15em]">{suffix}</span>}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      aria-label={`${value}${suffix}`}
      style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
      className={`inline-flex items-center leading-[1.15em] ${className}`}
    >
      <span aria-hidden="true" className="inline-flex items-center">
        {digits.map((digit, idx) => {
          // Roll into the second cycle (10 + digit) so even '0' visibly spins like an odometer
          const targetIndex = 10 + digit;
          const targetPercent = -(targetIndex / DIGITS_STRIP.length) * 100;

          return (
            <span
              key={idx}
              className="relative inline-block h-[1.15em] overflow-hidden"
            >
              <motion.span
                initial={{ y: '0%' }}
                animate={isInView ? { y: `${targetPercent}%` } : { y: '0%' }}
                transition={{
                  duration: 1.25 + idx * 0.12,
                  delay: delay + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col will-change-transform"
              >
                {DIGITS_STRIP.map((num, nIdx) => (
                  <span
                    key={nIdx}
                    className="block h-[1.15em] leading-[1.15em] text-center"
                  >
                    {num}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
      {suffix && <span className="whitespace-pre leading-[1.15em]">{suffix}</span>}
    </span>
  );
};
