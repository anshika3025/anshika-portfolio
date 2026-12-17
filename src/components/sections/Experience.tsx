import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { useCursor } from '../../context/CursorContext';

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);
  const { setCursor, resetCursor, prefersReducedMotion } = useCursor();

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experience"
      className="relative border-t border-[#1F1418] bg-[#080607] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Experience Timeline"
          title="Building in production, from sole ownership to scale."
          accentWord="scale."
          subtitle="Select an experience card below to expand full responsibilities, architectural decisions, and shipped deliverables in place."
        />

        <div className="relative space-y-5">
          {/* Vertical timeline hairline on larger viewports */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-5 hidden w-[1px] bg-gradient-to-b from-[#9E2A3F] via-[#3D0C16] to-transparent md:block"
          />

          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                layout={!prefersReducedMotion}
                transition={{ layout: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
                className={`relative border transition-colors duration-300 md:ml-14 ${
                  isOpen
                    ? 'border-[#9E2A3F]/80 bg-[#120C0F]'
                    : 'border-[#27151A] bg-[#0D090B] hover:border-[#6A1627]'
                }`}
              >
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[41px] hidden h-3 w-3 border transition-colors md:block ${
                    isOpen
                      ? 'border-[#C45B6E] bg-[#9E2A3F]'
                      : 'border-[#6A1627] bg-[#080607]'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  onMouseEnter={() => setCursor('label', isOpen ? 'COLLAPSE' : 'EXPAND')}
                  onMouseLeave={resetCursor}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:p-8 focus:outline-none"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-[#C45B6E]">0{idx + 1}</span>
                      <span className="border border-[#3D0C16] bg-[#1A0E12] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#D6CCC2] uppercase">
                        {exp.badge}
                      </span>
                      <span className="font-mono text-xs text-[#9A8F92]">{exp.period}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#F5EFE6] sm:text-3xl">
                      {exp.company}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#D6CCC2]">
                      <Building2 className="h-3.5 w-3.5 text-[#9E2A3F]" />
                      <span>{exp.role}</span>
                      <span className="text-[#5E5356]">·</span>
                      <span className="text-[#9A8F92]">{exp.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#9A8F92] uppercase">
                      {isOpen ? 'Hide details' : 'View details'}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#C45B6E] bg-[#6A1627] text-[#F5EFE6]'
                          : 'border-[#3D0C16] bg-[#150E11] text-[#D6CCC2]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#27151A] px-6 pt-6 pb-8 sm:px-8">
                        <p className="max-w-3xl text-sm leading-relaxed text-[#D6CCC2] sm:text-base">
                          {exp.summary}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                          <div className="space-y-3 lg:col-span-8">
                            <div className="font-mono text-[11px] tracking-[0.18em] text-[#9E2A3F] uppercase">
                              Key Contributions
                            </div>
                            <ul className="space-y-2.5">
                              {exp.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#9A8F92]"
                                >
                                  <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C45B6E]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-4">
                            <div className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#9E2A3F] uppercase">
                              Core Architecture &amp; Stack
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {exp.architectureFocus.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[#3D0C16] bg-[#190E12] px-3 py-1.5 font-mono text-[11px] text-[#D6CCC2]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}

          {/* Academic Credential Row */}
          <div className="border border-[#221318] bg-[#0B0809] px-6 py-5 md:ml-14 sm:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                  Academic Foundation
                </span>
                <p className="mt-1 font-display text-xl text-[#F5EFE6]">
                  {PROFILE.education.degree} —{' '}
                  <span className="italic text-[#D6CCC2]">
                    {PROFILE.education.institution}
                  </span>
                </p>
              </div>
              <div className="font-mono text-xs text-[#9A8F92]">
                {PROFILE.education.period} · {PROFILE.education.score}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
