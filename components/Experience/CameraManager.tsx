'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

interface CameraManagerProps {
  activeScene: number;
  children: React.ReactNode;
}

export default function CameraManager({ activeScene, children }: CameraManagerProps) {
  const { camera } = useThree();

  // Define waypoints for each scene [x, y, z]
  const waypoints = {
    0: { pos: [0, 0, 8], rot: [0, 0, 0] },         // Intro
    1: { pos: [0, 0, 6], rot: [0, 0, 0] },         // Scene 1: Balloons
    2: { pos: [0, 1, 4], rot: [-0.2, 0, 0] },      // Scene 2: Cake Reveal
    3: { pos: [0, 0, 3], rot: [0, 0, 0] },         // Scene 3: Invitation Card
    4: { pos: [0, 0, 7], rot: [0, 0, 0] },         // Scene 4: Countdown
    5: { pos: [0, 0, 5], rot: [0, 0, 0] },         // Scene 5: Gallery
    6: { pos: [0, 0, 10], rot: [0, 0, 0] },        // Scene 6: Finale
  };

  useFrame(() => {
    const target = waypoints[activeScene as keyof typeof waypoints] || waypoints[0];

    // Smooth interpolation for the camera position
    camera.position.lerp(new THREE.Vector3(...target.pos), 0.05);

    // Smooth interpolation for the camera rotation (lookAt center)
    const targetRot = new THREE.Vector3(0, 0, 0);
    camera.lookAt(targetRot);
  });

  return <>{children}</>;
}
