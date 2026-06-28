'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

export default function InvitationReveal() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = React.useRef(0);

  useScrollTimeline('invitation-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame(() => {
    if (!groupRef.current) return;
    const p = scrollProgress.current;
    groupRef.current.position.z = THREE.MathUtils.lerp(-5, 3, p * 2);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(0, -0.2, p);
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        {/* Glass Card */}
        <mesh castShadow>
          <boxGeometry args={[2, 3, 0.1]} />
          <MeshTransmissionMaterial
            thickness={0.2}
            roughness={0.1}
            transmission={1}
            color="#fff"
            backside
          />
        </mesh>
      </Float>
    </group>
  );
}
