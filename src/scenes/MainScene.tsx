'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import CinematicCamera from './CinematicCamera';
import Environment from './Environment';
import Fireflies from './Fireflies';
import PostProcessing from './PostProcessing';
import IntroSection from './sections/IntroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import { SECTION_POSITIONS } from '@/lib/constants';

function SceneContent() {
  return (
    <>
      <CinematicCamera />
      <Environment />
      <Fireflies />
      <IntroSection position={SECTION_POSITIONS[0]} />
      <AboutSection position={SECTION_POSITIONS[1]} />
      <SkillsSection position={SECTION_POSITIONS[2]} />
      <ProjectsSection position={SECTION_POSITIONS[3]} />
      <EducationSection position={SECTION_POSITIONS[4]} />
      <ExperienceSection position={SECTION_POSITIONS[5]} />
      <ContactSection position={SECTION_POSITIONS[6]} />
      <PostProcessing />
    </>
  );
}

export default function MainScene() {
  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{
          position: [0, 0, 8],
          fov: 52,
          near: 0.1,
          far: 300,
        }}
        dpr={[1, 2]}
        frameloop="always"
      >
        <color attach="background" args={['#030712']} />
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
