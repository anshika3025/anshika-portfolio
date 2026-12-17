import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { MagneticButton } from '../ui/MagneticButton';
import {
  ProjectPerspectiveFrame,
  BondsPeSchematic,
  YansarthiSchematic,
  AcmsSchematic,
  HrmsSchematic,
} from '../ui/ProjectVisuals';
import { useCursor } from '../../context/CursorContext';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { setCursor, resetCursor, prefersReducedMotion } = useCursor();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const [bondspe, yansarthi, acms, hrms] = PROJECTS;

  const renderSchematic = (project: ProjectItem) => {
    switch (project.layoutVariant) {
      case 'flagship':
        return <BondsPeSchematic playStoreUrl={project.playStoreUrl} />;
      case 'operations':
        return <YansarthiSchematic playStoreUrl={project.playStoreUrl} />;
      case 'security':
        return <AcmsSchematic playStoreUrl={project.playStoreUrl} />;
      case 'precision':
        return <HrmsSchematic playStoreUrl={project.playStoreUrl} />;
    }
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[#1F1418] bg-[#0A0708] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Featured Work"
          title="Production mobile apps shipped to real users."
          accentWord="real users."
          subtitle="Each project uses a distinct architectural composition. Hover to inspect workflows or click any showcase to expand full technical specifications and Google Play links."
        />

        <div className="space-y-8">
          {/* 01. BONDSPE — Full-Width Editorial Flagship Split Showcase */}
          <motion.article
            layoutId={prefersReducedMotion ? undefined : `project-card-${bondspe.id}`}
            onClick={() => setSelectedProject(bondspe)}
            onMouseEnter={() => setCursor('label', 'EXPLORE')}
            onMouseLeave={resetCursor}
            className="group relative cursor-pointer overflow-hidden border border-[#6A1627]/55 bg-[#100A0D] transition-colors duration-500 hover:border-[#C45B6E]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#C45B6E]">{bondspe.index}</span>
                      <span className="h-[1px] w-5 bg-[#6A1627]" />
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#9A8F92] uppercase">
                        {bondspe.category}
                      </span>
                    </div>
                    {bondspe.accentMetric && (
                      <span className="border border-[#6A1627] bg-[#3D0C16]/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#F5EFE6] uppercase">
                        {bondspe.accentMetric}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-4xl font-medium text-[#F5EFE6] transition-colors group-hover:text-[#C45B6E] sm:text-5xl">
                    {bondspe.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-wide text-[#D6CCC2]">
                    {bondspe.subtitle}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-[#9A8F92] sm:text-base">
                    {bondspe.description}
                  </p>

                  {/* Hover-enhanced highlights */}
                  <ul className="mt-6 space-y-2 border-t border-[#24141A] pt-5">
                    {bondspe.highlights.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D6CCC2] sm:text-sm"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C45B6E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#24141A] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {bondspe.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#2B151B] bg-[#160D11] px-2.5 py-1 font-mono text-[10px] text-[#D6CCC2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-[#C45B6E] uppercase transition-transform duration-300 group-hover:translate-x-1">
                    Inspect Case <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="border-t border-[#2B151B] bg-[#090607] p-5 sm:p-7 lg:col-span-6 lg:border-t-0 lg:border-l">
                <ProjectPerspectiveFrame className="h-full">
                  <BondsPeSchematic playStoreUrl={bondspe.playStoreUrl} />
                </ProjectPerspectiveFrame>
              </div>
            </div>
          </motion.article>

          {/* 02 YANSARTHI & 03 ACMS — Asymmetric 2-Column Interactive Engineering Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 02. Yansarthi (7 cols) */}
            <motion.article
              layoutId={prefersReducedMotion ? undefined : `project-card-${yansarthi.id}`}
              onClick={() => setSelectedProject(yansarthi)}
              onMouseEnter={() => setCursor('label', 'VIEW')}
              onMouseLeave={resetCursor}
              className="group flex cursor-pointer flex-col justify-between border border-[#2B151B] bg-[#0E090B] p-6 transition-all duration-400 hover:border-[#9E2A3F] sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#C45B6E]">
                    {yansarthi.index} · {yansarthi.category}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#D6CCC2] uppercase">
                    {yansarthi.accentMetric}
                  </span>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-3xl font-medium text-[#F5EFE6] transition-colors group-hover:text-[#C45B6E] sm:text-4xl">
                      {yansarthi.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#9A8F92]">
                      {yansarthi.subtitle}
                    </p>
                  </div>
                  <a
                    href={yansarthi.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C45B6E] hover:underline"
                  >
                    Google Play <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9A8F92]">
                  {yansarthi.description}
                </p>

                <div className="mt-6">
                  <ProjectPerspectiveFrame>
                    <YansarthiSchematic playStoreUrl={yansarthi.playStoreUrl} />
                  </ProjectPerspectiveFrame>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#24141A] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {yansarthi.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#2B151B] bg-[#160D11] px-2.5 py-1 font-mono text-[10px] text-[#D6CCC2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#F5EFE6] uppercase">
                  Details <ArrowUpRight className="h-3.5 w-3.5 text-[#C45B6E]" />
                </span>
              </div>
            </motion.article>

            {/* 03. ACMS (5 cols) */}
            <motion.article
              layoutId={prefersReducedMotion ? undefined : `project-card-${acms.id}`}
              onClick={() => setSelectedProject(acms)}
              onMouseEnter={() => setCursor('label', 'VIEW')}
              onMouseLeave={resetCursor}
              className="group flex cursor-pointer flex-col justify-between border border-[#2B151B] bg-[#0E090B] p-6 transition-all duration-400 hover:border-[#9E2A3F] sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#C45B6E]">
                    {acms.index} · GovTech
                  </span>
                  <span className="font-mono text-[10px] text-[#D6CCC2] uppercase">
                    AES-256
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-medium text-[#F5EFE6] transition-colors group-hover:text-[#C45B6E] sm:text-4xl">
                  {acms.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9A8F92]">{acms.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#9A8F92]">
                  {acms.description}
                </p>

                <div className="mt-6">
                  <ProjectPerspectiveFrame>
                    <AcmsSchematic playStoreUrl={acms.playStoreUrl} />
                  </ProjectPerspectiveFrame>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#24141A] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {acms.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#2B151B] bg-[#160D11] px-2.5 py-1 font-mono text-[10px] text-[#D6CCC2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#F5EFE6] uppercase">
                  Details <ArrowUpRight className="h-3.5 w-3.5 text-[#C45B6E]" />
                </span>
              </div>
            </motion.article>
          </div>

          {/* 04. HRMS — Compact Precision Engineering Horizontal Strip */}
          <motion.article
            layoutId={prefersReducedMotion ? undefined : `project-card-${hrms.id}`}
            onClick={() => setSelectedProject(hrms)}
            onMouseEnter={() => setCursor('label', 'OPEN')}
            onMouseLeave={resetCursor}
            className="group cursor-pointer border border-[#2B151B] bg-[#0D090B] p-6 transition-all duration-400 hover:border-[#9E2A3F] sm:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-[#C45B6E]">{hrms.index}</span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#9A8F92] uppercase">
                    {hrms.category}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-medium text-[#F5EFE6] transition-colors group-hover:text-[#C45B6E]">
                  {hrms.name} — <span className="italic text-[#D6CCC2]">{hrms.subtitle}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9A8F92]">
                  {hrms.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {hrms.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#2B151B] bg-[#160D11] px-2.5 py-1 font-mono text-[10px] text-[#D6CCC2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <HrmsSchematic playStoreUrl={hrms.playStoreUrl} />
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Shared-Layout / Editorial Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060405]/85 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              layoutId={
                prefersReducedMotion ? undefined : `project-card-${selectedProject.id}`
              }
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#6A1627] bg-[#0E090B] p-6 shadow-[0_35px_120px_rgba(0,0,0,0.9)] sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#27151A] pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[#C45B6E]">
                      {selectedProject.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#9A8F92] uppercase">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3
                    id="modal-project-title"
                    className="mt-2 font-display text-3xl font-medium text-[#F5EFE6] sm:text-5xl"
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#D6CCC2]">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  onMouseEnter={() => setCursor('label', 'CLOSE')}
                  onMouseLeave={resetCursor}
                  aria-label="Close project details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3D0C16] bg-[#160D11] text-[#D6CCC2] transition-colors hover:border-[#C45B6E] hover:text-[#F5EFE6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                      Overview
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6CCC2] sm:text-base">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                      Shipped Capabilities
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9A8F92]"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#C45B6E]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#27151A] bg-[#130C0F] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#C45B6E] uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Architectural Approach</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#D6CCC2]">
                      {selectedProject.architectureNotes}
                    </p>
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-5">
                  {renderSchematic(selectedProject)}

                  <div>
                    <div className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#9E2A3F] uppercase">
                      Technologies Used
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#3D0C16] bg-[#180F13] px-2.5 py-1 font-mono text-[11px] text-[#D6CCC2]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      href={selectedProject.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      cursorLabel="STORE"
                      className="inline-flex w-full items-center justify-center gap-2.5 border border-[#9E2A3F] bg-[#6A1627] px-5 py-3.5 font-mono text-xs tracking-[0.16em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#821C30]"
                    >
                      <span>View on Google Play</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
