'use client';

import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useScroll } from '@/context/ScrollContext';
import gsap from 'gsap';
import { getCameraPosition, getCameraLookAt } from '@/animations/cameraPath';

const EASE = 'power2.inOut';
const LERP = 0.08;

export default function CinematicCamera() {
  const { camera } = useThree();
  const { scrollProgress } = useScroll();
  const targetPos = useRef({ x: 0, y: 0, z: 8 });
  const targetLook = useRef({ x: 0, y: 0, z: 0 });
  const currentPos = useRef({ x: 0, y: 0, z: 8 });
  const currentLook = useRef({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    const pos = getCameraPosition(scrollProgress);
    const look = getCameraLookAt(scrollProgress);
    targetPos.current = { x: pos.x, y: pos.y, z: pos.z };
    targetLook.current = { x: look.x, y: look.y, z: look.z };
    gsap.to(currentPos.current, {
      x: pos.x,
      y: pos.y,
      z: pos.z,
      duration: 1.2,
      ease: EASE,
      overwrite: true,
    });
    gsap.to(currentLook.current, {
      x: look.x,
      y: look.y,
      z: look.z,
      duration: 1.2,
      ease: EASE,
      overwrite: true,
    });
  }, [scrollProgress]);

  useFrame(() => {
    camera.position.x = currentPos.current.x;
    camera.position.y = currentPos.current.y;
    camera.position.z = currentPos.current.z;
    camera.lookAt(currentLook.current.x, currentLook.current.y, currentLook.current.z);
    camera.updateProjectionMatrix();
  });

  return null;
}
