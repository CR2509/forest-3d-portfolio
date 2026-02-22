'use client';

import { createContext, useContext, useRef, useState, useCallback } from 'react';

type ScrollContextType = {
  scrollProgress: number;
  setScrollProgress: (p: number) => void;
  sectionPositions: React.MutableRefObject<number[]>;
  registerSection: (index: number, z: number) => void;
};

const ScrollContext = createContext<ScrollContextType | null>(null);

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionPositions = useRef<number[]>([]);

  const registerSection = useCallback((index: number, z: number) => {
    sectionPositions.current[index] = z;
    sectionPositions.current.sort((a, b) => a - b);
  }, []);

  return (
    <ScrollContext.Provider
      value={{ scrollProgress, setScrollProgress, sectionPositions, registerSection }}
    >
      {children}
    </ScrollContext.Provider>
  );
}

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScroll must be used within ScrollProvider');
  return ctx;
}
