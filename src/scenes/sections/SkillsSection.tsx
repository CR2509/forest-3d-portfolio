'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { skillsCategories } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

type Props = { position: [number, number, number] };

const SPACING = 4;

export default function SkillsSection({ position }: Props) {
  const group = useRef<THREE.Group>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.1 * TIME_SCALE) * 0.04;
  });

  return (
    <group ref={group} position={position}>
      {skillsCategories.map((cat, i) => {
        const x = (i - 1) * SPACING;
        const isExpanded = expandedId === cat.id;
        return (
          <group key={cat.id} position={[x, 0, 0]}>
            <Html
              transform
              center
              distanceFactor={7}
              style={{ width: isExpanded ? 320 : 160, pointerEvents: 'auto', transition: 'width 0.4s ease' }}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : cat.id)}
                className={`glass-panel rounded-lg w-full text-left p-4 transition-all duration-300 ${
                  isExpanded ? 'ring-1 ring-[#10b981]/40' : ''
                }`}
              >
                <span className="text-sm font-medium text-[#d4af37]/90">{cat.label}</span>
                {isExpanded && (
                  <ul className="mt-3 space-y-1.5">
                    {cat.subSkills.map((skill) => (
                      <li key={skill} className="text-xs text-[#10b981]/90">
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
