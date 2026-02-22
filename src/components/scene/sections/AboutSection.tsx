'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import GlassPanel from '../GlassPanel';
import { about } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

export default function AboutSection() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.12 * TIME_SCALE) * 0.06;
  });

  return (
    <group ref={group} position={[0, 0, -10]}>
      <GlassPanel position={[0, 0, 0]} width={380} height={220}>
        <p className="text-[10px] tracking-[0.3em] text-[#10b981]/60 uppercase mb-2">02</p>
        <h2 className="text-lg font-medium tracking-wide text-[#d4af37]/90 border-b border-[#10b981]/30 pb-2 mb-3">
          {about.title}
        </h2>
        <p className="text-sm text-gray-300/90 leading-relaxed whitespace-pre-line">
          {about.body}
        </p>
      </GlassPanel>
    </group>
  );
}
