import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Contact } from './components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Active section detection for navbar indicator
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -50% 0px',
          threshold: 0,
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'home' ? 0 : -40 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <CursorProvider>
        <div className="relative min-h-screen bg-[#080607] text-[#F5EFE6]">
          <div className="noise-overlay" aria-hidden="true" />
          <ScrollProgress />
          <CustomCursor />

          <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

          <main>
            <Hero
              onViewProjects={() => scrollToSection('projects')}
              onScrollToAbout={() => scrollToSection('about')}
            />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact onBackToTop={() => scrollToSection('home')} />
          </main>
        </div>
      </CursorProvider>
    </MotionConfig>
  );
}

export default App;
