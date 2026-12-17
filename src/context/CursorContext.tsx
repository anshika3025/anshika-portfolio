import React, { createContext, useContext, useEffect, useState } from 'react';

export type CursorVariant = 'default' | 'pointer' | 'label';

interface CursorContextValue {
  variant: CursorVariant;
  label: string | null;
  isEnabled: boolean;
  prefersReducedMotion: boolean;
  setCursor: (variant: CursorVariant, label?: string | null) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  variant: 'default',
  label: null,
  isEnabled: false,
  prefersReducedMotion: false,
  setCursor: () => {},
  resetCursor: () => {},
});

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapabilities = () => {
      const finePointer = pointerQuery.matches;
      const reduced = motionQuery.matches;
      setPrefersReducedMotion(reduced);
      const active = finePointer && !reduced;
      setIsEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };

    syncCapabilities();
    pointerQuery.addEventListener('change', syncCapabilities);
    motionQuery.addEventListener('change', syncCapabilities);

    return () => {
      pointerQuery.removeEventListener('change', syncCapabilities);
      motionQuery.removeEventListener('change', syncCapabilities);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  const setCursor = (nextVariant: CursorVariant, nextLabel: string | null = null) => {
    setVariant(nextVariant);
    setLabel(nextLabel);
  };

  const resetCursor = () => {
    setVariant('default');
    setLabel(null);
  };

  return (
    <CursorContext.Provider
      value={{ variant, label, isEnabled, prefersReducedMotion, setCursor, resetCursor }}
    >
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
