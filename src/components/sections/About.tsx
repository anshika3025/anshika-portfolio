import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_FACTS, PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { MaskedReveal } from '../ui/MaskedReveal';
import { OdometerNumber } from '../ui/OdometerNumber';
import { useCursor } from '../../context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useCursor();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !statementRef.current) return;

    const ctx = gsap.context(() => {
      const words = statementRef.current?.querySelectorAll('.stage-word');
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.22, filter: 'blur(3px)', y: 8 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 82%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const manifestoWords =
    'I build mobile software that transforms complex business and financial workflows into calm, reliable interactions.'.split(
      ' ',
    );

  const emphasized = new Set(['mobile', 'software', 'complex', 'reliable', 'interactions.']);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-t border-[#1F1418] bg-[#0A0708] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="About Me"
          title="Crafted for production, engineered for ownership."
          accentWord="ownership."
        />

        {/* Scroll-Staged Editorial Statement */}
        <div
          ref={statementRef}
          className="mb-16 border-l-2 border-[#6A1627] pl-5 sm:mb-20 sm:pl-8"
        >
          <p className="font-display text-3xl leading-[1.2] font-normal tracking-[-0.01em] text-[#F5EFE6] sm:text-4xl lg:text-[2.9rem]">
            {manifestoWords.map((word, idx) => {
              const isAccent = emphasized.has(word.toLowerCase());
              return (
                <span
                  key={idx}
                  className={`stage-word inline-block will-change-[opacity,transform,filter] ${
                    isAccent ? 'italic text-[#C45B6E]' : ''
                  }`}
                >
                  {word}
                  {idx < manifestoWords.length - 1 ? '\u00A0' : ''}
                </span>
              );
            })}
          </p>
        </div>

        {/* Asymmetrical Editorial Content + Verified Milestones */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 text-base leading-relaxed text-[#D6CCC2] lg:col-span-6">
            <MaskedReveal>
              <p>
                With <span className="font-semibold text-[#F5EFE6]">2.5+ years</span> of
                production experience in React Native and TypeScript, my work focuses on mobile
                applications where reliability, security, and clear state architecture matter
                most—especially across <span className="text-[#F5EFE6]">FinTech</span> and{' '}
                <span className="text-[#F5EFE6]">enterprise government platforms</span>.
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.1}>
              <p className="text-[#9A8F92]">
                Whether rebuilding a live FinTech product screen by screen for 10,000 users or
                serving as the sole mobile developer shipping applications from initial requirements
                through Google Play Console and App Store Connect, I take end-to-end ownership of
                both architecture and user experience.
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-4 border-t border-[#24161A] pt-5 font-mono text-xs text-[#9A8F92]">
                <span className="text-[#C45B6E]">EDUCATION</span>
                <span>{PROFILE.education.degree}</span>
                <span className="text-[#5E5356]">·</span>
                <span>{PROFILE.education.institution}</span>
                <span className="text-[#5E5356]">·</span>
                <span className="text-[#D6CCC2]">
                  {PROFILE.education.period} ({PROFILE.education.score})
                </span>
              </div>
            </MaskedReveal>
          </div>

          {/* Strictly Verified Resume Highlights Grid */}
          <div className="grid grid-cols-1 gap-px border border-[#2B151B] bg-[#2B151B] sm:grid-cols-2 lg:col-span-6">
            {ABOUT_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className="flex flex-col justify-between bg-[#0D090B] p-6 transition-colors duration-300 hover:bg-[#140D10]"
              >
                <MaskedReveal delay={0.07 * idx}>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F]">
                      0{idx + 1}
                    </span>
                    <div className="mt-3 font-display text-4xl font-medium text-[#F5EFE6]">
                      {fact.odometer ? (
                        <OdometerNumber
                          value={fact.odometer.target}
                          suffix={fact.odometer.suffix}
                          delay={0.08 * idx}
                        />
                      ) : (
                        fact.value
                      )}
                    </div>
                  </div>
                </MaskedReveal>
                <MaskedReveal delay={0.07 * idx + 0.05}>
                  <div className="mt-5">
                    <div className="text-sm font-medium text-[#D6CCC2]">{fact.label}</div>
                    <div className="mt-1 text-xs text-[#9A8F92]">{fact.detail}</div>
                  </div>
                </MaskedReveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
