import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { useCursor } from '../../context/CursorContext';

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const { setCursor, resetCursor, prefersReducedMotion } = useCursor();

  const visibleCategories =
    activeCategoryId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategoryId);

  return (
    <section
      id="skills"
      className="relative border-t border-[#1F1418] bg-[#080607] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="Technical Stack"
          title="Tools & capabilities honed in production."
          accentWord="production."
          subtitle="Organized by architectural layer across mobile engineering, security, device hardware, and production release tooling."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            onMouseEnter={() => setCursor('pointer')}
            onMouseLeave={resetCursor}
            className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
              activeCategoryId === 'all'
                ? 'border border-[#9E2A3F] bg-[#6A1627] text-[#F5EFE6]'
                : 'border border-[#27151A] bg-[#0F0A0C] text-[#9A8F92] hover:border-[#6A1627] hover:text-[#F5EFE6]'
            }`}
          >
            All Layers (07)
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors ${
                  active
                    ? 'border border-[#9E2A3F] bg-[#6A1627] text-[#F5EFE6]'
                    : 'border border-[#27151A] bg-[#0F0A0C] text-[#9A8F92] hover:border-[#6A1627] hover:text-[#F5EFE6]'
                }`}
              >
                {cat.index} · {cat.title}
              </button>
            );
          })}
        </div>

        {/* Architectural Category Grid */}
        <div className="grid grid-cols-1 gap-px border border-[#27151A] bg-[#27151A] md:grid-cols-2">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className={`flex flex-col justify-between bg-[#0B0709] p-6 sm:p-8 ${
                visibleCategories.length === 1 ? 'md:col-span-2' : ''
              } ${
                visibleCategories.length === 7 && idx === 6 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#1E1216] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#C45B6E]">
                      {category.index}
                    </span>
                    <h3 className="font-display text-2xl font-medium text-[#F5EFE6]">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-[#5E5356]">
                    {category.skills.length} tools
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#9A8F92] sm:text-sm">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={skill.context}
                      onMouseEnter={() => setCursor('pointer')}
                      onMouseLeave={resetCursor}
                      className="border border-[#2B151B] bg-[#130C0F] px-3.5 py-2 font-mono text-xs text-[#D6CCC2] transition-colors duration-200 hover:border-[#9E2A3F] hover:bg-[#3D0C16]/35 hover:text-[#F5EFE6]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
