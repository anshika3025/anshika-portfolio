import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { useCursor } from '../../context/CursorContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#6A1627]/30 bg-[#080607]/88 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: AP Monogram + Availability */}
          <div className="flex items-center gap-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              onMouseEnter={() => setCursor('pointer')}
              onMouseLeave={resetCursor}
              className="group flex items-center gap-3 focus:outline-none"
              aria-label="Anshika Pandey Home"
            >
              <div className="relative flex h-10 w-10 items-center justify-center border border-[#6A1627]/70 bg-[#110C0E] transition-colors duration-300 group-hover:border-[#C45B6E] group-hover:bg-[#3D0C16]/40">
                <svg
                  viewBox="0 0 40 40"
                  className="h-6 w-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 30L15.5 10L23 30"
                    stroke="#F5EFE6"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                  <path d="M10.8 23.5H20.2" stroke="#C45B6E" strokeWidth="1.6" />
                  <path
                    d="M23 30V10H28.5C31.5 10 33.5 11.8 33.5 14.8C33.5 17.8 31.5 19.6 28.5 19.6H23"
                    stroke="#F5EFE6"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                  />
                </svg>
                <span className="absolute -right-0.5 -bottom-0.5 h-1.5 w-1.5 bg-[#9E2A3F]" />
              </div>
              <div className="hidden sm:block">
                <span className="block font-display text-lg leading-none font-medium tracking-wide text-[#F5EFE6]">
                  Anshika Pandey
                </span>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.18em] text-[#9A8F92] uppercase">
                  React Native
                </span>
              </div>
            </a>

            <div className="hidden items-center gap-2 border-l border-[#3D0C16]/70 pl-5 xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C45B6E] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C45B6E]" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.08em] text-[#D6CCC2]">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Center: Editorial Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  onMouseEnter={() => setCursor('pointer')}
                  onMouseLeave={resetCursor}
                  className={`relative px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#F5EFE6]' : 'text-[#9A8F92] hover:text-[#F5EFE6]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-3.5 bottom-0.5 left-3.5 h-[1.5px] bg-[#C45B6E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Let's Talk CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton
                href="#contact"
                onClick={() => handleLinkClick('contact')}
                cursorLabel="CHAT"
                className="group inline-flex items-center gap-2 border border-[#9E2A3F]/70 bg-[#3D0C16]/45 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-all duration-300 hover:border-[#C45B6E] hover:bg-[#6A1627]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C45B6E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5EFE6]" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[#3D0C16] bg-[#110C0E] text-[#F5EFE6] transition-colors hover:border-[#9E2A3F] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080607]/98 px-6 pt-24 pb-10 backdrop-blur-lg lg:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="mb-4 flex items-center gap-2 border-b border-[#3D0C16]/60 pb-4">
                <span className="h-2 w-2 rounded-full bg-[#C45B6E]" />
                <span className="font-mono text-xs text-[#D6CCC2]">{PROFILE.availability}</span>
              </div>

              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-baseline justify-between border-b border-[#1F1418] py-4 text-left transition-colors ${
                      isActive ? 'text-[#F5EFE6]' : 'text-[#9A8F92]'
                    }`}
                  >
                    <span className="font-display text-3xl font-medium">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#9E2A3F]">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className="flex w-full items-center justify-center gap-2 border border-[#9E2A3F] bg-[#6A1627] py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5EFE6] uppercase"
              >
                Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] text-[#9A8F92]">
                {PROFILE.location} · {PROFILE.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
