'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIME_SCALE } from '@/lib/cinematic';

const EMERALD = new THREE.Color('#10b981');

function ParticleLayer({
  count,
  size,
  opacity,
  spread,
  yMin,
  yMax,
  depthCenter,
  depthSpread,
}: {
  count: number;
  size: number;
  opacity: number;
  spread: number;
  yMin: number;
  yMax: number;
  depthCenter: number;
  depthSpread: number;
}) {
  const points = useRef<THREE.Points>(null);
  const { positions, baseY } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const y = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      const py = yMin + Math.random() * (yMax - yMin);
      y[i] = py;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = depthCenter + (Math.random() - 0.5) * depthSpread;
    }
    return { positions: pos, baseY: y };
  }, [count, spread, yMin, yMax, depthCenter, depthSpread]);

  useFrame((state) => {
    if (!points.current) return;
    const pos = points.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime * TIME_SCALE;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] = baseY[i] + Math.sin(time * 1.5 + i * 0.3) * 0.2;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={EMERALD}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Fireflies() {
  return (
    <>
      <ParticleLayer count={40} size={0.08} opacity={0.6} spread={80} yMin={0.5} yMax={10} depthCenter={-80} depthSpread={50} />
      <ParticleLayer count={35} size={0.1} opacity={0.75} spread={50} yMin={0.8} yMax={7} depthCenter={-20} depthSpread={40} />
      <ParticleLayer count={30} size={0.12} opacity={0.85} spread={30} yMin={1} yMax={5} depthCenter={30} depthSpread={25} />
    </>
  );
}
