import React from 'react';
import { MaskedReveal } from './MaskedReveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  title,
  accentWord,
  subtitle,
  align = 'left',
}) => {
  const renderTitle = () => {
    if (!accentWord) return title;
    const parts = title.split(new RegExp(`(${accentWord})`, 'i'));
    return parts.map((part, i) =>
      part.toLowerCase() === accentWord.toLowerCase() ? (
        <span key={i} className="font-display italic text-[#C45B6E]">
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    );
  };

  return (
    <div
      className={`mb-12 md:mb-16 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : ''}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="font-mono text-xs tracking-[0.22em] text-[#C45B6E]">{index}</span>
        <span className="h-[1px] w-8 bg-[#6A1627]" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A8F92]">
          {label}
        </span>
      </div>

      <MaskedReveal>
        <h2 className="font-display text-4xl font-medium tracking-[-0.015em] text-[#F5EFE6] sm:text-5xl md:text-6xl">
          {renderTitle()}
        </h2>
      </MaskedReveal>

      {subtitle && (
        <MaskedReveal delay={0.12}>
          <p
            className={`mt-4 max-w-2xl text-sm leading-relaxed text-[#9A8F92] sm:text-base ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {subtitle}
          </p>
        </MaskedReveal>
      )}
    </div>
  );
};
