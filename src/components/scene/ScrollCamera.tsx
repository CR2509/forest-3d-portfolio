'use client';

import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useScroll } from '@/context/ScrollContext';
import gsap from 'gsap';
import { TIME_SCALE } from '@/lib/cinematic';

const Z_START = 4;
const Z_END = -48;
const EASE = 'power3.out';
const DRIFT_AMOUNT = 0.06;
const DRIFT_SPEED = 0.12;

export default function ScrollCamera() {
  const { camera } = useThree();
  const { scrollProgress } = useScroll();
  const target = useRef({ z: Z_START, x: 0 });

  useEffect(() => {
    const z = Z_START + (Z_END - Z_START) * scrollProgress;
    gsap.to(target.current, {
      z,
      duration: 0.9,
      ease: EASE,
      overwrite: true,
    });
  }, [scrollProgress]);

  useFrame((state) => {
    const t = state.clock.elapsedTime * TIME_SCALE * DRIFT_SPEED;
    target.current.x = Math.sin(t) * DRIFT_AMOUNT;
    camera.position.x = target.current.x;
    camera.position.z = target.current.z;
    camera.updateProjectionMatrix();
  });

  return null;
}
