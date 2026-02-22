'use client';

import { useScroll } from '@/context/ScrollContext';

export default function TopBar() {
  const { scrollProgress } = useScroll();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex flex-col">
      <div className="flex items-center justify-between px-6 py-4">
        <span className="text-sm font-medium tracking-widest text-white/90 uppercase">
          Folio
        </span>
      </div>
      <div className="h-px w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#10b981]/80 to-[#d4af37]/60 transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </header>
  );
}
