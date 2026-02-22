'use client';

import { contact } from '@/data/placeholder';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="flex items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={scrollToTop}
          className="pointer-events-auto text-[10px] tracking-[0.25em] text-white/40 hover:text-[#10b981]/80 uppercase transition-colors"
          aria-label="Back to top"
        >
          Back to top
        </button>
        <div className="flex gap-6 pointer-events-auto">
          <a
            href={`mailto:${contact.email}`}
            className="text-[10px] tracking-widest text-white/50 hover:text-[#10b981]/80 transition-colors"
          >
            Email
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-widest text-white/50 hover:text-[#10b981]/80 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-widest text-white/50 hover:text-[#10b981]/80 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
