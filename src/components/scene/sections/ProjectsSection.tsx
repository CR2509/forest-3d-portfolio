'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { projects } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

const RADIUS = 5;
const COUNT = projects.length;

export default function ProjectsSection() {
  const group = useRef<THREE.Group>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useFrame((state) => {
    if (group.current)
      group.current.rotation.y = state.clock.elapsedTime * 0.08 * TIME_SCALE;
  });

  return (
    <group ref={group} position={[0, 0, -26]}>
      {/* Section title */}
      <Html position={[0, 2.8, 0]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div className="text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#10b981]/80 uppercase">
            Selected Work
          </p>
          <h2 className="text-2xl font-light text-white/90 mt-1">Projects</h2>
          <p className="text-[10px] tracking-[0.2em] text-white/50 uppercase mt-2">
            Click to view
          </p>
        </div>
      </Html>
      {projects.map((project, i) => {
        const angle = (i / COUNT) * Math.PI * 2;
        const x = Math.cos(angle) * RADIUS;
        const z = Math.sin(angle) * RADIUS;
        const isExpanded = expanded === project.id;
        const num = String(i + 1).padStart(2, '0');
        return (
          <group key={project.id} position={[x, 0, z]} rotation={[0, -angle, 0]}>
            <Html
              transform
              center
              distanceFactor={6}
              style={{
                width: isExpanded ? 360 : 200,
                transition: 'width 0.4s ease',
                pointerEvents: 'auto',
              }}
            >
              <div
                className={`glass-panel rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                  isExpanded ? 'ring-2 ring-[#10b981]/50' : ''
                }`}
                style={{
                  width: '100%',
                  minHeight: isExpanded ? 220 : 140,
                  transform: isExpanded ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: isExpanded
                    ? '0 0 40px rgba(16, 185, 129, 0.2)'
                    : undefined,
                }}
                onClick={() => setExpanded(isExpanded ? null : project.id)}
              >
                <div className="p-4">
                  <span className="text-[10px] tracking-widest text-[#10b981]/60">{num}</span>
                  <h3 className="text-base font-medium text-[#d4af37]/90 mt-0.5">
                    {project.title}
                  </h3>
                  {isExpanded && (
                    <p className="mt-2 text-sm text-gray-300/90 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded bg-[#10b981]/20 text-[#10b981]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
