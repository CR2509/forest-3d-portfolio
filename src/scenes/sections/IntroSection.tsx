'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { intro } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

type Props = { position: [number, number, number] };

export default function IntroSection({ position }: Props) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.12 * TIME_SCALE) * 0.06;
  });

  return (
    <group ref={group} position={position}>
      <Html transform center distanceFactor={12} style={{ pointerEvents: 'none' }}>
        <div className="text-center max-w-xl mx-auto animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-light tracking-tight text-white">
            {intro.title}
          </h1>
          <p className="mt-8 text-sm tracking-[0.35em] text-white/70 uppercase">
            {intro.scrollCta}
          </p>
          <p className="mt-3 text-xs tracking-[0.25em] text-[#10b981]/80 uppercase">
            {intro.projectsCta}
          </p>
        </div>
      </Html>
    </group>
  );
}
