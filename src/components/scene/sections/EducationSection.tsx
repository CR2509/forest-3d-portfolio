'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import GlassPanel from '../GlassPanel';
import { education, experience } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

export default function EducationSection() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.1 * TIME_SCALE) * 0.04;
  });

  return (
    <group ref={group} position={[0, 0, -36]}>
      <GlassPanel position={[-3.5, 0.2, 0]} width={280} height={200}>
        <h2 className="text-lg font-medium text-[#d4af37]/90 border-b border-[#10b981]/30 pb-2 mb-3">
          Education
        </h2>
        <ul className="space-y-2 text-sm text-gray-300/90">
          {education.map((item, i) => (
            <li key={i}>
              <span className="font-medium text-white/90">{item.title}</span>
              <br />
              <span className="text-[#10b981]/80">{item.org}</span> · {item.year}
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassPanel position={[3.5, 0.2, 0]} width={280} height={200}>
        <h2 className="text-lg font-medium text-[#d4af37]/90 border-b border-[#10b981]/30 pb-2 mb-3">
          Experience
        </h2>
        <ul className="space-y-2 text-sm text-gray-300/90">
          {experience.map((item, i) => (
            <li key={i}>
              <span className="font-medium text-white/90">{item.title}</span>
              <br />
              <span className="text-[#10b981]/80">{item.org}</span> · {item.year}
            </li>
          ))}
        </ul>
      </GlassPanel>
    </group>
  );
}
