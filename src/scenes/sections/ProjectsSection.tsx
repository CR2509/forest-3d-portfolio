'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { projects } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

type Props = { position: [number, number, number] };

const RADIUS = 4.5;
const COUNT = projects.length;

export default function ProjectsSection({ position }: Props) {
  const group = useRef<THREE.Group>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  useFrame((state) => {
    if (group.current && !focusedId)
      group.current.rotation.y = state.clock.elapsedTime * 0.06 * TIME_SCALE;
  });

  return (
    <group ref={group} position={position}>
      {projects.map((project, i) => {
        const angle = (i / COUNT) * Math.PI * 2;
        const x = Math.cos(angle) * RADIUS;
        const z = Math.sin(angle) * RADIUS;
        const isFocused = focusedId === project.id;
        return (
          <group key={project.id} position={[x, 0, z + (isFocused ? 1.8 : 0)]} rotation={[0, -angle, 0]}>
            <Html
              transform
              center
              distanceFactor={6}
              style={{
                width: isFocused ? 380 : 180,
                pointerEvents: 'auto',
                transition: 'width 0.4s ease',
              }}
            >
              <div
                className={`glass-panel rounded-lg overflow-hidden transition-all duration-300 ${
                  isFocused ? 'ring-2 ring-[#10b981]/50' : 'cursor-pointer hover:ring-1 hover:ring-[#10b981]/40'
                }`}
                style={{
                  minHeight: isFocused ? 280 : 120,
                  boxShadow: isFocused ? '0 0 40px rgba(16, 185, 129, 0.15)' : undefined,
                }}
              >
                {!isFocused ? (
                  <button
                    type="button"
                    onClick={() => setFocusedId(project.id)}
                    className="w-full p-4 text-left"
                  >
                    <span className="text-[10px] tracking-widest text-[#10b981]/60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-medium text-[#d4af37]/90 mt-0.5">{project.title}</h3>
                    <p className="mt-1 text-xs text-white/50">Click to view</p>
                  </button>
                ) : (
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] tracking-widest text-[#10b981]/60">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFocusedId(null)}
                        className="text-xs tracking-wider text-white/60 hover:text-[#10b981] uppercase"
                      >
                        Close
                      </button>
                    </div>
                    <h3 className="text-lg font-medium text-[#d4af37]/90 mt-1">{project.title}</h3>
                    <p className="mt-3 text-sm text-gray-300/90 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded bg-[#10b981]/20 text-[#10b981]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
