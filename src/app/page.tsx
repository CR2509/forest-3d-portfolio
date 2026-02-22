'use client';

import { useRef, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollProvider, useScroll } from '@/context/ScrollContext';
import LoadingScreen from '@/components/LoadingScreen';
import TopBar from '@/components/ui/TopBar';
import SectionNav from '@/components/ui/SectionNav';
import Footer from '@/components/ui/Footer';
import { SCROLL_HEIGHT } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const MainScene = dynamic(() => import('@/scenes/MainScene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-[#030712]">
      <div className="w-10 h-10 border-2 border-[#10b981]/50 border-t-[#10b981] rounded-full animate-spin" />
    </div>
  ),
});

function ScrollDriver() {
  const { setScrollProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });
    return () => st.kill();
  }, [setScrollProgress]);

  return (
    <div
      ref={containerRef}
      className="relative left-0 w-full pointer-events-none"
      style={{ height: SCROLL_HEIGHT }}
      aria-hidden
    />
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  if (!mounted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#030712]">
        <div className="w-10 h-10 border-2 border-[#10b981]/50 border-t-[#10b981] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <ScrollProvider>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <MainScene />
      <TopBar />
      <SectionNav />
      <Footer />
      {/* Tall spacer so the page scrolls; ScrollTrigger tracks this */}
      <div className="relative z-0" style={{ minHeight: SCROLL_HEIGHT }}>
        <ScrollDriver />
      </div>
    </ScrollProvider>
  );
}
