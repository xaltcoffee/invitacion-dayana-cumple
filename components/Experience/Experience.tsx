'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Environment, ContactShadows } from '@react-three/drei';
import { useStore } from '@/store/useStore';

import Welcome from './scenes/Welcome';
import CakeReveal from './scenes/CakeReveal';
import BlowCandles from './scenes/BlowCandles';
import MemoryWall from './scenes/MemoryWall';
import Countdown from './scenes/Countdown';
import InvitationReveal from './scenes/InvitationReveal';
import RSVP from './scenes/RSVP';
import Intro from './scenes/Intro';
import SceneErrorBoundary from './SceneErrorBoundary';
import CameraManager from './CameraManager';

export default function Experience() {
  const { currentScene, experienceState } = useStore();

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 8], fov: 50 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0a0a2e']} />

      {/* High-End Lighting Setup */}
      <ambientLight intensity={0.8} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1.5} castShadow />

      {/* Cinematic Rim Lights for 3D depth */}
      <pointLight position={[-5, 2, 2]} color="#4FC3F7" intensity={2} distance={10} />
      <pointLight position={[5, -2, 2]} color="#F06292" intensity={2} distance={10} />
      <pointLight position={[0, 5, -5]} color="#FFD54F" intensity={1} distance={15} />

      <Environment preset="studio" />


      <Suspense fallback={
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.1]} />
          <meshStandardMaterial color="white" />
        </mesh>
      }>
        <SceneErrorBoundary>
          {experienceState === 'INTRO' ? (
            <Intro />
          ) : (
            <CameraManager activeScene={currentScene}>
              <Welcome />
              <MemoryWall />
              <Countdown />
              <InvitationReveal />
              <RSVP />
            </CameraManager>
          )}
        </SceneErrorBoundary>
      </Suspense>

      <ContactShadows opacity={0.4} scale={20} blur={2} far={10} resolution={256} color="#000000" />
    </Canvas>
  );
}
