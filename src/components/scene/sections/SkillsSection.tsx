'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { skills } from '@/data/placeholder';
import { TIME_SCALE } from '@/lib/cinematic';

const EMERALD = new THREE.Color('#10b981');

function SkillOrb({
  position,
  scale,
  name,
}: {
  position: [number, number, number];
  scale: number;
  name: string;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  useFrame((state) => {
    if (mesh.current)
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2 * TIME_SCALE;
  });

  const s = scale * 0.5 + (hovered ? 0.15 : 0);
  const glow = hovered ? 0.5 : 0.2;

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        scale={s}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={EMERALD}
          emissive={EMERALD}
          emissiveIntensity={glow}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {hovered && (
        <Html center distanceFactor={6} style={{ pointerEvents: 'none' }}>
          <div className="px-3 py-1 rounded bg-black/60 border border-[#10b981]/40 text-[#10b981] text-xs whitespace-nowrap">
            {name}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function SkillsSection() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.1 * TIME_SCALE) * 0.04;
  });

  const positions: [number, number, number][] = [];
  const n = skills.length;
  const radius = 4;
  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    positions.push([
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.6,
      0,
    ]);
  }

  return (
    <group ref={group} position={[0, 0, -18]}>
      <Html position={[0, 2.2, 0]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div className="text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#10b981]/80 uppercase">03</p>
          <h2 className="text-xl font-light text-white/90 mt-0.5">Skills</h2>
        </div>
      </Html>
      {skills.map((skill, i) => (
        <SkillOrb
          key={skill.name}
          position={positions[i]}
          scale={0.4 + skill.level * 0.4}
          name={skill.name}
        />
      ))}
    </group>
  );
}
