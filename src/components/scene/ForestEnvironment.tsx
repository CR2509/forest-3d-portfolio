'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIME_SCALE } from '@/lib/cinematic';

const EMERALD = new THREE.Color('#064e3b');
const DARK_TREE = new THREE.Color('#011a14');
const DARK_GROUND = new THREE.Color('#010d0a');

function Tree({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current)
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1 * TIME_SCALE) * 0.02;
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

export default function ForestEnvironment() {
  const trees: { position: [number, number, number]; scale: number }[] = [];
  for (let i = 0; i < 40; i++) {
    const angle = (i / 40) * Math.PI * 2 + Math.random() * 0.5;
    const r = 8 + Math.random() * 25;
    trees.push({
      position: [Math.cos(angle) * r, 0, Math.sin(angle) * r],
      scale: 0.6 + Math.random() * 0.8,
    });
  }

  return (
    <>
      <fog attach="fog" args={['#020a08', 10, 38]} />
      <ambientLight intensity={0.08} color={EMERALD} />
      {/* Strong key light from one side — foreground contrast */}
      <directionalLight
        position={[14, 16, 6]}
        intensity={1.0}
        color="#f5e6c8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />
      <directionalLight position={[-8, 5, -4]} intensity={0.12} color="#10b981" />
      <pointLight position={[2, 5, 3]} intensity={0.25} color="#10b981" distance={18} />
      {/* Fill from key side for foreground */}
      <pointLight position={[6, 4, 2]} intensity={0.2} color="#f5e6c8" distance={25} />
      {/* Ground — darker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 80, 1, 1]} />
        <meshStandardMaterial
          color={DARK_GROUND}
          roughness={0.95}
          metalness={0}
          envMapIntensity={0.15}
        />
      </mesh>
      {trees.map((t, i) => (
        <Tree key={i} position={t.position} scale={t.scale} />
      ))}
    </>
  );
}
