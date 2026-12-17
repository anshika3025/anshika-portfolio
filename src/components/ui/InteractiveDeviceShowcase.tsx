import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Layers, ShieldCheck, Radio, Smartphone, Lock, Cpu } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

interface ArchLayer {
  id: string;
  tab: string;
  tag: string;
  title: string;
  subtitle: string;
  nodes: { label: string; detail: string }[];
  footerNote: string;
  icon: React.ReactNode;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: 'arch',
    tab: '01 · Architecture',
    tag: 'FEATURE-BASED STRUCTURE',
    title: 'Modular React Native Core',
    subtitle: 'TypeScript-first mobile architecture built for maintainability and scale.',
    nodes: [
      { label: 'features/mutual-funds', detail: 'End-to-end investment flows & portfolio state' },
      { label: 'store/zustand', detail: 'Predictable atomic stores + REST sync' },
      { label: 'navigation/stacks', detail: 'Role-gated & authenticated screen graphs' },
    ],
    footerNote: 'BondsPe V2 · Live with 10K users',
    icon: <Layers className="h-4 w-4 text-[#C45B6E]" />,
  },
  {
    id: 'security',
    tab: '02 · Security',
    tag: 'FINTECH & GOV PROTECTION',
    title: 'Defense-in-Depth Mobile Auth',
    subtitle: 'Layered cryptography & hardware biometrics for sensitive financial and field data.',
    nodes: [
      { label: 'react-native-biometrics', detail: 'Hardware biometric + MPIN lock screen' },
      { label: 'AES-256 / RSA', detail: 'Encrypted API payloads & token-based sessions' },
      { label: 'OTP Verification', detail: 'Verified session onboarding & field checks' },
    ],
    footerNote: 'BondsPe & ACMS · Production Security',
    icon: <ShieldCheck className="h-4 w-4 text-[#C45B6E]" />,
  },
  {
    id: 'realtime',
    tab: '03 · Device & Sync',
    tag: 'NATIVE HARDWARE & SOCKET.IO',
    title: 'Field Telemetry & Live State',
    subtitle: 'Connecting camera, GPS, maps, and bidirectional sockets cleanly.',
    nodes: [
      { label: 'Socket.IO Channels', detail: 'Live fleet job-card & status transitions' },
      { label: 'GPS Camera Stamp', detail: 'Timestamp + coordinates embedded on capture' },
      { label: 'Store Releases', detail: 'Google Play Console & App Store Connect' },
    ],
    footerNote: 'Yansarthi & ACMS · 7+ Apps Managed',
    icon: <Radio className="h-4 w-4 text-[#C45B6E]" />,
  },
];

export const InteractiveDeviceShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isEnabled, prefersReducedMotion, setCursor, resetCursor } = useCursor();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnabled || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    resetCursor();
  };

  const current = ARCH_LAYERS[activeIdx];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursor('label', 'INSPECT')}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[410px] select-none"
      style={{ perspective: 1200 }}
    >
      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute -inset-4 border border-[#3D0C16]/45 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 h-6 w-6 border-t border-r border-[#C45B6E]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 h-6 w-6 border-b border-l border-[#C45B6E]/60"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        className="relative border border-[#6A1627]/50 bg-[#0D090B]/95 p-3.5 shadow-[0_30px_90px_-20px_rgba(61,12,22,0.55)] backdrop-blur-sm sm:p-4"
      >
        {/* Top Interactive Mode Switcher */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2B151B] pb-2.5">
          <div className="flex items-center gap-2">
            <Smartphone className="h-3.5 w-3.5 text-[#C45B6E]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#D6CCC2] uppercase">
              Mobile Blueprint
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#9A8F92]">iOS · Android</span>
        </div>

        {/* Layer tabs */}
        <div className="mb-3 grid grid-cols-3 gap-1.5" role="tablist" aria-label="Architecture layers">
          {ARCH_LAYERS.map((layer, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`relative px-2 py-1.5 text-left font-mono text-[10px] tracking-[0.06em] transition-colors ${
                  active ? 'text-[#F5EFE6]' : 'text-[#9A8F92] hover:text-[#D6CCC2]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-device-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 border border-[#9E2A3F]/80 bg-[#3D0C16]/55"
                  />
                )}
                <span className="relative z-10 block truncate">{layer.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Inner Mobile Device Mockup Frame */}
        <div className="relative overflow-hidden border border-[#3D0C16]/70 bg-gradient-to-b from-[#160D11] via-[#10090C] to-[#090607] p-4">
          {/* Device notch & status bar */}
          <div className="mb-3.5 flex items-center justify-between">
            <span className="font-mono text-[10px] text-[#9A8F92]">RN 0.7x · TS</span>
            <div className="h-3.5 w-20 rounded-full border border-[#3D0C16] bg-[#080607]" />
            <div className="flex items-center gap-1.5">
              <Lock className="h-3 w-3 text-[#C45B6E]" />
              <Cpu className="h-3 w-3 text-[#9A8F92]" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <div>
                <div className="mb-1 flex items-center gap-2">
                  {current.icon}
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#C45B6E]">
                    {current.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-[#F5EFE6] sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9A8F92]">
                  {current.subtitle}
                </p>
              </div>

              <div className="space-y-2 pt-0.5">
                {current.nodes.map((node, i) => (
                  <div
                    key={node.label}
                    className="group flex items-start justify-between gap-3 border border-[#2B151B] bg-[#0B0709]/90 px-3 py-2 transition-colors hover:border-[#9E2A3F]/60"
                  >
                    <div>
                      <div className="font-mono text-[11px] font-medium text-[#F5EFE6]">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#9A8F92]">{node.detail}</div>
                    </div>
                    <span className="font-mono text-[10px] text-[#9E2A3F]">0{i + 1}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#2B151B] pt-2.5">
                <span className="font-mono text-[10px] tracking-wider text-[#D6CCC2]">
                  {current.footerNote}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C45B6E]" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Honest studio footnote */}
        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#9A8F92]">
          <span>Click tabs above to inspect layers</span>
          <span className="text-[#C45B6E]">Interactive Spec</span>
        </div>
      </motion.div>
    </div>
  );
};
