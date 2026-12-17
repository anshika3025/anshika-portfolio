import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin, ArrowDown } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitHeadline } from '../ui/MaskedReveal';
import { InteractiveDeviceShowcase } from '../ui/InteractiveDeviceShowcase';
import { HeroWaterRipple } from '../ui/HeroWaterRipple';
import { useCursor } from '../../context/CursorContext';

// Set to false to disable the hero WebGL pond ripple effect and show a static background.
const ENABLE_WATER_RIPPLE = true;

interface HeroProps {
  onViewProjects: () => void;
  onScrollToAbout: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewProjects, onScrollToAbout }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useCursor();

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Interactive WebGL pond water refraction on Hero background only */}
      <HeroWaterRipple enabled={ENABLE_WATER_RIPPLE} containerRef={heroRef} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-3 border border-[#3D0C16] bg-[#110C0E]/90 px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C45B6E]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#D6CCC2] uppercase">
                {PROFILE.name} · {PROFILE.title}
              </span>
            </motion.div>

            <h1 className="font-display text-[2.85rem] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem]">
              <SplitHeadline
                as="span"
                inView={false}
                text={PROFILE.heroHeadlineLine1}
                highlightWords={['digital', 'experiences']}
                highlightClassName="italic text-[#C45B6E]"
                className="block"
                delay={0.08}
              />
              <SplitHeadline
                as="span"
                inView={false}
                text={PROFILE.heroHeadlineLine2}
                highlightWords={['interaction']}
                highlightClassName="italic text-[#C45B6E]"
                className="mt-1 block"
                delay={0.28}
              />
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#9A8F92] sm:text-lg"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onViewProjects}
                cursorLabel="EXPLORE"
                className="group inline-flex items-center gap-3 border border-[#9E2A3F] bg-[#6A1627] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5EFE6] uppercase transition-all duration-300 hover:border-[#C45B6E] hover:bg-[#821C30]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download="Anshika_Pandey_Resume.pdf"
                cursorLabel="PDF"
                className="group inline-flex items-center gap-3 border border-[#3D0C16] bg-[#110C0E] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#D6CCC2] uppercase transition-all duration-300 hover:border-[#9E2A3F] hover:text-[#F5EFE6]"
              >
                <Download className="h-4 w-4 text-[#C45B6E] transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Location & Editorial Metadata Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.72 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#24161A] pt-6 text-xs text-[#9A8F92]"
            >
              <div className="flex items-center gap-2 font-mono tracking-wider">
                <MapPin className="h-3.5 w-3.5 text-[#C45B6E]" />
                <span>Based in {PROFILE.location}</span>
              </div>
              <div className="font-mono tracking-wider">
                <span className="text-[#D6CCC2]">2.5+ Years</span> · Production React Native
              </div>
              <div className="font-mono tracking-wider">
                <span className="text-[#D6CCC2]">FinTech</span> &amp; Enterprise Mobile
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Architectural Mobile Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <InteractiveDeviceShowcase />
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 hidden items-center justify-between border-t border-[#1D1215] pt-5 sm:flex"
        >
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#5E5356] uppercase">
            00 / Portfolio Edition
          </span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onScrollToAbout();
            }}
            className="group flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#9A8F92] uppercase transition-colors hover:text-[#F5EFE6]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#C45B6E]" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
