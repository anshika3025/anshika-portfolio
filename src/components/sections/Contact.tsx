import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  ArrowUp,
  Github,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitHeadline, MaskedReveal } from '../ui/MaskedReveal';
import { useCursor } from '../../context/CursorContext';

interface ContactProps {
  onBackToTop: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onBackToTop }) => {
  const [copied, setCopied] = useState(false);
  const { setCursor, resetCursor, prefersReducedMotion } = useCursor();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#1F1418] bg-[#0A0608] pt-24 pb-12 sm:pt-32"
    >
      {/* Subtle bottom maroon horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-80 opacity-25 blur-[130px]"
        style={{
          background: 'radial-gradient(ellipse at center bottom, #6A1627 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.22em] text-[#C45B6E]">05</span>
          <span className="h-[1px] w-8 bg-[#6A1627]" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A8F92]">
            Get in Touch
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SplitHeadline
              as="h2"
              text="Have something interesting to build?"
              highlightWords={['interesting', 'build?']}
              highlightClassName="italic text-[#C45B6E]"
              className="font-display text-5xl leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:text-6xl lg:text-7xl"
            />
            <MaskedReveal delay={0.15}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9A8F92] sm:text-lg">
                Open to impactful React Native engineering roles, FinTech mobile architectures, and
                end-to-end product collaborations. Let&apos;s build something dependable.
              </p>
            </MaskedReveal>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <MagneticButton
              href={`mailto:${PROFILE.email}?subject=Hello%20Anshika%20%E2%80%94%20React%20Native%20Opportunity`}
              cursorLabel="EMAIL"
              className="inline-flex items-center gap-3 border border-[#9E2A3F] bg-[#6A1627] px-7 py-4 text-xs font-semibold tracking-[0.18em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#821C30]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="mt-16 grid grid-cols-1 gap-px border border-[#2B151B] bg-[#2B151B] sm:grid-cols-2 lg:grid-cols-4">
          {/* Email */}
          <div className="flex flex-col justify-between bg-[#0D090B] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                Email
              </span>
              <Mail className="h-4 w-4 text-[#C45B6E]" />
            </div>
            <div className="mt-5">
              <a
                href={`mailto:${PROFILE.email}`}
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className="block break-all text-sm font-medium text-[#F5EFE6] transition-colors hover:text-[#C45B6E]"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9A8F92] transition-colors hover:text-[#F5EFE6]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C45B6E]" />
                    <span className="text-[#C45B6E]">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex flex-col justify-between bg-[#0D090B] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                LinkedIn
              </span>
              <Linkedin className="h-4 w-4 text-[#C45B6E]" />
            </div>
            <div className="mt-5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursor('label', 'OPEN')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:text-[#C45B6E]"
              >
                <span>anshika-pandey</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <p className="mt-2 font-mono text-[11px] text-[#9A8F92]">
                Professional profile &amp; network
              </p>
            </div>
          </div>

          {/* GitHub + Phone */}
          <div className="flex flex-col justify-between bg-[#0D090B] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                Direct &amp; Code
              </span>
              <Phone className="h-4 w-4 text-[#C45B6E]" />
            </div>
            <div className="mt-5 space-y-2.5">
              <a
                href="tel:+919454041058"
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className="block text-sm font-medium text-[#F5EFE6] transition-colors hover:text-[#C45B6E]"
              >
                {PROFILE.phone}
              </a>
              <div className="inline-flex items-center gap-1.5 border border-dashed border-[#3D0C16] px-2 py-1 font-mono text-[10px] text-[#9A8F92]">
                <Github className="h-3 w-3 text-[#C45B6E]" />
                <span>GitHub URL · Pending addition</span>
              </div>
            </div>
          </div>

          {/* Resume Download */}
          <div className="flex flex-col justify-between bg-[#0D090B] p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                Curriculum Vitae
              </span>
              <Download className="h-4 w-4 text-[#C45B6E]" />
            </div>
            <div className="mt-5">
              <a
                href={PROFILE.resumeUrl}
                download="Anshika_Pandey_Resume.pdf"
                onMouseEnter={() => setCursor('label', 'PDF')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-2 border border-[#3D0C16] bg-[#160D11] px-4 py-2.5 font-mono text-xs text-[#F5EFE6] transition-colors hover:border-[#C45B6E] hover:bg-[#3D0C16]/50"
              >
                <Download className="h-3.5 w-3.5 text-[#C45B6E]" />
                <span>Download Resume</span>
              </a>
              <p className="mt-2 font-mono text-[11px] text-[#9A8F92]">PDF · Updated CV</p>
            </div>
          </div>
        </div>

        {/* Sophisticated Animated Editorial Footer */}
        <footer className="mt-20 border-t border-[#24161A] pt-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <motion.span
                initial={prefersReducedMotion ? false : { width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="hidden h-[1px] bg-[#C45B6E] sm:block"
              />
              <span className="font-mono text-xs text-[#9A8F92]">
                © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#5E5356] uppercase">
                React · TypeScript · Lenis · Motion
              </span>
              <MagneticButton
                onClick={onBackToTop}
                cursorLabel="TOP"
                ariaLabel="Scroll back to top"
                className="flex h-10 w-10 items-center justify-center border border-[#3D0C16] bg-[#120B0E] text-[#D6CCC2] transition-colors hover:border-[#C45B6E] hover:bg-[#6A1627] hover:text-[#F5EFE6]"
              >
                <ArrowUp className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};
