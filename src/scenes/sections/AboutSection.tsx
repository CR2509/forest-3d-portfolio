'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import GlassPanel from '@/components/scene/GlassPanel';
import { about } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

type Props = { position: [number, number, number] };

export default function AboutSection({ position }: Props) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.1 * TIME_SCALE) * 0.05;
  });

  return (
    <group ref={group} position={position}>
      <GlassPanel position={[0, 0, 0]} width={380} height={220}>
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
