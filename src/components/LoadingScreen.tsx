'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2600;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(1, elapsed / duration);
      setProgress(p);
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(onComplete, 500);
    };
    requestAnimationFrame(tick);
  }, [onComplete]);

  const ringScale = 0.25 + progress * 0.6;
  const opacity = 1 - progress * 0.9;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] transition-opacity duration-700"
      style={{ opacity }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="loading-core absolute rounded-full border-2 border-[#10b981]"
          style={{
            width: 100,
            height: 100,
            boxShadow: `
              0 0 30px rgba(16, 185, 129, 0.5),
              0 0 60px rgba(16, 185, 129, 0.2),
              inset 0 0 25px rgba(16, 185, 129, 0.15)
            `,
            transform: `scale(${ringScale})`,
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            animation: 'pulse-core 2s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full border border-[#d4af37]/50"
          style={{
            width: 76,
            height: 76,
            transform: `scale(${ringScale * 0.8})`,
            boxShadow: '0 0 20px rgba(212, 175, 55, 0.25)',
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
      <p
        className="mt-40 text-xs tracking-[0.35em] text-[#10b981]/90 uppercase"
        style={{ opacity: 0.6 + progress * 0.4 }}
      >
        Initializing Experience
      </p>
    </div>
  );
}
