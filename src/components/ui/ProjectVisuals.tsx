import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Radio,
  Camera,
  MapPin,
  Lock,
  Layers,
  Smartphone,
  CheckCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useCursor } from '../../context/CursorContext';

interface PerspectiveFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const ProjectPerspectiveFrame: React.FC<PerspectiveFrameProps> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { isEnabled, prefersReducedMotion } = useCursor();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 24,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnabled || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        className="h-full w-full transition-transform duration-300"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface PlayStoreLiveBarProps {
  url: string;
  packageId: string;
}

export const PlayStoreLiveBar: React.FC<PlayStoreLiveBarProps> = ({ url, packageId }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    className="group/link mt-4 flex items-center justify-between gap-3 border border-[#6A1627]/70 bg-[#140B0E] px-3.5 py-2.5 transition-colors duration-200 hover:border-[#C45B6E] hover:bg-[#3D0C16]/50"
  >
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C45B6E]" />
      <span className="truncate font-mono text-[10px] tracking-[0.08em] text-[#F5EFE6] uppercase">
        Google Play
      </span>
      <span className="hidden truncate font-mono text-[10px] text-[#9A8F92] sm:inline">
        · {packageId}
      </span>
    </div>
    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#C45B6E] uppercase transition-colors group-hover/link:text-[#F5EFE6]">
      <span>View App</span>
      <ExternalLink className="h-3 w-3" />
    </span>
  </a>
);

export const BondsPeSchematic: React.FC<{ playStoreUrl: string }> = ({ playStoreUrl }) => {
  const [moduleTab, setModuleTab] = useState<'mf' | 'auth'>('mf');

  return (
    <div className="blueprint-grid relative flex h-full flex-col justify-between border border-[#3D0C16]/80 bg-[#0B0709] p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between border-b border-[#251319] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#C45B6E]" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#D6CCC2] uppercase">
              BondsPe V2 · Architecture Blueprint
            </span>
          </div>
          <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setModuleTab('mf')}
              className={`px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
                moduleTab === 'mf'
                  ? 'bg-[#6A1627] text-[#F5EFE6]'
                  : 'bg-[#170E12] text-[#9A8F92] hover:text-[#F5EFE6]'
              }`}
            >
              Mutual Funds
            </button>
            <button
              type="button"
              onClick={() => setModuleTab('auth')}
              className={`px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
                moduleTab === 'auth'
                  ? 'bg-[#6A1627] text-[#F5EFE6]'
                  : 'bg-[#170E12] text-[#9A8F92] hover:text-[#F5EFE6]'
              }`}
            >
              MPIN + Bio
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border border-[#2B151B] bg-[#120B0E] p-4">
            <div className="font-mono text-[10px] tracking-[0.16em] text-[#C45B6E] uppercase">
              {moduleTab === 'mf' ? 'End-to-End Flow' : 'Security Gate'}
            </div>
            <div className="mt-2 font-display text-xl text-[#F5EFE6]">
              {moduleTab === 'mf' ? 'Investment & Portfolio' : 'Biometric + MPIN'}
            </div>
            <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-[#9A8F92]">
              {moduleTab === 'mf' ? (
                <>
                  <li>→ Fund Discovery &amp; Filtering</li>
                  <li>→ Investment Order Workflow</li>
                  <li>→ Portfolio Holdings &amp; Sync</li>
                </>
              ) : (
                <>
                  <li>→ react-native-biometrics</li>
                  <li>→ 4/6-digit MPIN Fallback</li>
                  <li>→ Encrypted Session Handshake</li>
                </>
              )}
            </ul>
          </div>

          <div className="flex flex-col justify-between border border-[#2B151B] bg-[#120B0E] p-4">
            <div>
              <div className="font-mono text-[10px] tracking-[0.16em] text-[#9E2A3F] uppercase">
                V2 State Layer
              </div>
              <div className="mt-2 font-mono text-xs text-[#D6CCC2]">
                Zustand + REST Contracts
              </div>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-[#241318] pt-3 font-mono text-[10px] text-[#9A8F92]">
              <div className="flex justify-between">
                <span>Architecture</span>
                <span className="text-[#F5EFE6]">Feature-based</span>
              </div>
              <div className="flex justify-between">
                <span>Scale</span>
                <span className="text-[#C45B6E]">10K Live Users</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PlayStoreLiveBar url={playStoreUrl} packageId="com.bondspeapp" />
    </div>
  );
};

export const YansarthiSchematic: React.FC<{ playStoreUrl: string }> = ({ playStoreUrl }) => {
  const roles = ['Junior Engineer', 'Mechanic', 'Storekeeper', 'Timekeeper'];
  const [selectedRole, setSelectedRole] = useState(0);

  const roleTasks = [
    'Assigns vehicle inspection & raises maintenance job card',
    'Executes diagnostics, repairs & uploads photo evidence',
    'Validates parts inventory & approves spare-parts issuance',
    'Logs workshop timestamps & final completion certificate',
  ];

  return (
    <div className="relative flex h-full flex-col justify-between border border-[#3D0C16]/70 bg-[#0B0709] p-5">
      <div>
        <div className="flex items-center justify-between border-b border-[#251319] pb-3">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-[#C45B6E]" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#D6CCC2] uppercase">
              Socket.IO Role Matrix
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#C45B6E]">4 Roles</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2" onClick={(e) => e.stopPropagation()}>
          {roles.map((role, idx) => (
            <button
              key={role}
              type="button"
              onClick={() => setSelectedRole(idx)}
              className={`border px-2.5 py-2 text-left font-mono text-[10px] transition-colors ${
                selectedRole === idx
                  ? 'border-[#C45B6E] bg-[#3D0C16]/60 text-[#F5EFE6]'
                  : 'border-[#27151A] bg-[#120B0E] text-[#9A8F92] hover:text-[#D6CCC2]'
              }`}
            >
              0{idx + 1} · {role}
            </button>
          ))}
        </div>

        <div className="mt-3 border border-[#27151A] bg-[#120B0E] p-3.5">
          <div className="font-mono text-[10px] text-[#C45B6E] uppercase">
            Active Role Workflow
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#D6CCC2]">
            {roleTasks[selectedRole]}
          </p>
          <div className="mt-3 flex flex-wrap gap-3 font-mono text-[10px] text-[#9A8F92]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[#C45B6E]" /> Maps + GPS
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle className="h-3 w-3 text-[#C45B6E]" /> Completion Certs
            </span>
          </div>
        </div>
      </div>

      <PlayStoreLiveBar url={playStoreUrl} packageId="com.yansarthi.app" />
    </div>
  );
};

export const AcmsSchematic: React.FC<{ playStoreUrl: string }> = ({ playStoreUrl }) => (
  <div className="relative flex h-full flex-col justify-between border border-[#3D0C16]/70 bg-[#0B0709] p-5">
    <div>
      <div className="flex items-center justify-between border-b border-[#251319] pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#C45B6E]" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#D6CCC2] uppercase">
            AES-256 Field Pipeline
          </span>
        </div>
        <Lock className="h-3.5 w-3.5 text-[#9E2A3F]" />
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between border border-[#27151A] bg-[#120B0E] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <Camera className="h-4 w-4 text-[#C45B6E]" />
            <div>
              <div className="font-mono text-[11px] text-[#F5EFE6]">GPS-Stamped Capture</div>
              <div className="font-mono text-[10px] text-[#9A8F92]">
                Lat/Lng + Timestamp baked on image
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#9E2A3F]">STEP 01</span>
        </div>

        <div className="flex items-center justify-between border border-[#27151A] bg-[#120B0E] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#C45B6E]" />
            <div>
              <div className="font-mono text-[11px] text-[#F5EFE6]">AES-256 + OTP Auth</div>
              <div className="font-mono text-[10px] text-[#9A8F92]">
                Encrypted API payloads &amp; token session
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#9E2A3F]">STEP 02</span>
        </div>

        <div className="flex items-center justify-between border border-[#27151A] bg-[#120B0E] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <Smartphone className="h-4 w-4 text-[#C45B6E]" />
            <div>
              <div className="font-mono text-[11px] text-[#F5EFE6]">Multipart Field Sync</div>
              <div className="font-mono text-[10px] text-[#9A8F92]">
                Digitised Anganwadi centre records
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-[#9E2A3F]">STEP 03</span>
        </div>
      </div>
    </div>

    <PlayStoreLiveBar url={playStoreUrl} packageId="com.pcs.acms" />
  </div>
);

export const HrmsSchematic: React.FC<{ playStoreUrl: string }> = ({ playStoreUrl }) => (
  <div className="relative flex h-full flex-col justify-between border border-[#3D0C16]/70 bg-[#0B0709] p-5">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#C45B6E] uppercase">
          <Clock className="h-3.5 w-3.5" />
          <span>Workforce &amp; Play Compliance</span>
        </div>
        <div className="font-mono text-xs text-[#D6CCC2]">
          Late-attendance logic · Leave validation · Android SDK / Gradle API-level upgrades
        </div>
      </div>
      <div className="flex shrink-0 gap-2 font-mono text-[10px]">
        <span className="border border-[#3D0C16] bg-[#170E12] px-2.5 py-1 text-[#D6CCC2]">
          Gradle
        </span>
        <span className="border border-[#3D0C16] bg-[#170E12] px-2.5 py-1 text-[#D6CCC2]">
          Play API Fix
        </span>
      </div>
    </div>
    <PlayStoreLiveBar url={playStoreUrl} packageId="com.pcs.HRMSApp" />
  </div>
);
