'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIME_SCALE } from '@/lib/cinematic';

const EMERALD = new THREE.Color('#064e3b');
const DARK_TREE = new THREE.Color('#011a14');
const DARK_GROUND = new THREE.Color('#010c09');

function Tree({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const phase = Math.random() * Math.PI * 2;
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime * TIME_SCALE * 0.15 + phase;
    group.current.rotation.y = Math.sin(t) * 0.025;
    group.current.rotation.z = Math.sin(t * 0.7) * 0.01;
  });
  return (
    <group ref={group} position={position} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
        <coneGeometry args={[0.4, 1.8, 6]} />
        <meshStandardMaterial color={DARK_TREE} roughness={0.92} metalness={0.03} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.3, 6]} />
        <meshStandardMaterial color={new THREE.Color('#0d0806')} roughness={0.95} />
      </mesh>
    </group>
  );
}

export default function Environment() {
  const trees: { position: [number, number, number]; scale: number }[] = [];
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2 + Math.random() * 0.5;
    const r = 12 + Math.random() * 60;
    trees.push({
      position: [Math.cos(angle) * r, 0, Math.sin(angle) * r],
      scale: 0.5 + Math.random() * 0.9,
    });
  }

  return (
    <>
      <fog attach="fog" args={['#020908', 18, 85]} />
      <ambientLight intensity={0.07} color={EMERALD} />
      <directionalLight
        position={[12, 18, 8]}
        intensity={0.85}
        color="#f5e6c8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={120}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-10, 6, -5]} intensity={0.1} color="#10b981" />
      <pointLight position={[0, 6, 5]} intensity={0.2} color="#10b981" distance={40} />
      <pointLight position={[5, 4, 0]} intensity={0.15} color="#f5e6c8" distance={35} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[200, 400, 1, 1]} />
        <meshStandardMaterial
          color={DARK_GROUND}
          roughness={0.96}
          metalness={0}
          envMapIntensity={0.12}
        />
      </mesh>
      {trees.map((t, i) => (
        <Tree key={i} position={t.position} scale={t.scale} />
      ))}
    </>
  );
}
