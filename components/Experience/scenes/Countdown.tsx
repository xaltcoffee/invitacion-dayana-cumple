'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

export default function Countdown() {
  const groupRef = useRef<THREE.Group>(null);
  const fireworksRef = useRef<THREE.Group>(null);
  const scrollProgress = React.useRef(0);

  useScrollTimeline('countdown-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame((state) => {
    if (!groupRef.current) return;

    const p = scrollProgress.current;
    groupRef.current.position.z = THREE.MathUtils.lerp(-5, 0, p * 2);

    if (fireworksRef.current) {
      fireworksRef.current.children.forEach((particle) => {
        particle.position.y += particle.userData.velocity.y * 0.1;
        particle.position.x += particle.userData.velocity.x * 0.1;
        particle.position.z += particle.userData.velocity.z * 0.1;
        particle.userData.velocity.y -= 0.01; // Gravity
        if (particle.position.y < -2) {
          particle.position.set(0, 0, 0);
          particle.userData.velocity.set(
            (Math.random() - 0.5) * 0.5,
            Math.random() * 0.5 + 0.2,
            (Math.random() - 0.5) * 0.5
          );
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      <group ref={fireworksRef}>
        {Array.from({ length: 100 }).map((_, i) => (
          <mesh key={i} userData={{ velocity: new THREE.Vector3((Math.random() - 0.5) * 0.2, Math.random() * 0.5, (Math.random() - 0.5) * 0.2) }}>
            <sphereGeometry args={[0.02]} />
            <meshStandardMaterial color={['#fbbf24', '#ec4899', '#a855f7'][Math.floor(Math.random() * 3)]} emissive="#fff" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
