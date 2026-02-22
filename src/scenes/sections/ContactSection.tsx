'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import GlassPanel from '@/components/scene/GlassPanel';
import { contact } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

type Props = { position: [number, number, number] };

export default function ContactSection({ position }: Props) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.08 * TIME_SCALE) * 0.04;
  });

  return (
    <group ref={group} position={position}>
      <GlassPanel position={[0, 0, 0]} width={320} height={160}>
        <h2 className="text-lg font-medium text-[#d4af37]/90 border-b border-[#10b981]/30 pb-2 mb-4">
          Contact
        </h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href={`mailto:${contact.email}`} className="text-[#10b981] hover:text-[#34d399] transition-colors">
            {contact.email}
          </a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-[#10b981] hover:text-[#34d399] transition-colors">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#10b981] hover:text-[#34d399] transition-colors">
            LinkedIn
          </a>
        </div>
      </GlassPanel>
    </group>
  );
}
