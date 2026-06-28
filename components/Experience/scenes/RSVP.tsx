'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

export default function RSVP() {
  const particlesRef = useRef<THREE.Group>(null);
  const { rsvpConfirmed } = useStore();

  useFrame(() => {
    if (!particlesRef.current) return;

    if (rsvpConfirmed) {
      particlesRef.current.children.forEach((p) => {
        p.position.y += 0.1;
        p.position.x += (Math.random() - 0.5) * 0.05;
        if (p.position.y > 5) p.position.set(0, -2, 0);
      });
    }
  });

  return (
    <group position={[0, 0, -5]}>
      <group ref={particlesRef} visible={rsvpConfirmed}>
        {Array.from({ length: 100 }).map((_, i) => (
          <mesh key={i} position={[(Math.random() - 0.5) * 10, -2, (Math.random() - 0.5) * 10]}>
            <sphereGeometry args={[0.05]} />
            <meshStandardMaterial color="#0077be" emissive="#0077be" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
