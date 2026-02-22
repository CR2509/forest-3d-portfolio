'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import GlassPanel from '../GlassPanel';
import { contact } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

export default function ContactSection() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.12 * TIME_SCALE) * 0.05;
  });

  return (
    <group ref={group} position={[0, 0, -46]}>
      <GlassPanel position={[0, 0, 0]} width={340} height={180}>
        <p className="text-[10px] tracking-[0.3em] text-[#10b981]/60 uppercase mb-2">06</p>
        <h2 className="text-lg font-medium text-[#d4af37]/90 border-b border-[#10b981]/30 pb-2 mb-4">
          Contact
        </h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <a
            href={`mailto:${contact.email}`}
            className="text-[#10b981] hover:text-[#34d399] transition-colors"
          >
            {contact.email}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#10b981] hover:text-[#34d399] transition-colors"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#10b981] hover:text-[#34d399] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={contact.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#10b981] hover:text-[#34d399] transition-colors"
          >
            Twitter
          </a>
        </div>
      </GlassPanel>
    </group>
  );
}
