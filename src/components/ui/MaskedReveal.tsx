import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCursor } from '../../context/CursorContext';

interface MaskedRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.7,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const { prefersReducedMotion } = useCursor();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <div className="overflow-hidden py-[0.14em] -my-[0.14em]">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
          transition={{
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

interface SplitHeadlineProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  inView?: boolean;
}

export const SplitHeadline: React.FC<SplitHeadlineProps> = ({
  text,
  className = '',
  highlightWords = [],
  highlightClassName = 'text-[#C45B6E] italic',
  delay = 0,
  as: Tag = 'h2',
  inView = true,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const { prefersReducedMotion } = useCursor();
  const words = text.split(' ');
  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase());
  const shouldAnimate = inView ? isInView : true;

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?:;]/g, '').toLowerCase();
          const isHighlighted = normalizedHighlights.includes(clean);
          return (
            <span key={idx} className={isHighlighted ? highlightClassName : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?:;]/g, '').toLowerCase();
        const isHighlighted = normalizedHighlights.includes(clean);

        return (
          <span
            key={idx}
            className="inline-block overflow-hidden align-baseline py-[0.18em] -my-[0.18em] px-[0.08em] -mx-[0.08em]"
          >
            <motion.span
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
              initial={{ y: '100%', opacity: 0 }}
              animate={shouldAnimate ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{
                duration: 0.7,
                delay: delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
};
