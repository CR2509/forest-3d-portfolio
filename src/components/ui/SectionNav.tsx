'use client';

import { useScroll } from '@/context/ScrollContext';
import { SCROLL_HEIGHT, SECTIONS } from '@/lib/constants';

export default function SectionNav() {
  const { scrollProgress } = useScroll();

  const total = SECTIONS.length;
  const currentIndex = Math.min(total - 1, Math.floor(scrollProgress * total));

  const scrollToSection = (index: number) => {
    const progress = index / SECTIONS.length;
    const top = progress * SCROLL_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed right-6 top-1/2 z-50 -translate-y-1/2 pointer-events-auto hidden md:block"
      aria-label="Section navigation"
    >
      <ul className="flex flex-col gap-5">
        {SECTIONS.map((section, i) => {
          const isActive = currentIndex === i;
          return (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => scrollToSection(i)}
                className="group flex items-center gap-3 text-right"
                aria-label={`Go to ${section.label}`}
              >
                <span
                  className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#10b981]' : 'text-white/40 group-hover:text-white/70'
                  }`}
                >
                  {section.short}
                </span>
                <span
                  className={`h-px w-6 transition-all duration-200 ${
                    isActive ? 'bg-[#10b981] w-8' : 'bg-white/30 group-hover:bg-white/50'
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
