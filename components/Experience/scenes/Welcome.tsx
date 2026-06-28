'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollTimeline } from '@/hooks/useScrollTimeline';

export default function Welcome() {
  const giftRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Group>(null);
  const scrollProgress = React.useRef(0);

  useScrollTimeline('welcome-section', (progress) => {
    scrollProgress.current = progress;
  });

  useFrame((state) => {
    if (!giftRef.current) return;

    giftRef.current.rotation.y += 0.01;

    const p = scrollProgress.current;
    if (p > 0.1 && p < 0.3) {
      giftRef.current.position.y = Math.sin(state.clock.elapsedTime * 20) * 0.1;
      giftRef.current.position.z = THREE.MathUtils.lerp(0, 2, p * 3);
    }

    if (p >= 0.3 && particlesRef.current) {
      particlesRef.current.visible = true;
      particlesRef.current.children.forEach((child) => {
        const vel = child.userData.velocity;
        child.position.x += vel.x * 0.1;
        child.position.y += vel.y * 0.1;
        child.position.z += vel.z * 0.1;

        // Add gentle floating bubble effect
        child.position.x += Math.sin(state.clock.elapsedTime + child.position.y) * 0.02;
      });
      giftRef.current.visible = false;
    } else if (particlesRef.current) {
      particlesRef.current.visible = false;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={giftRef}>
          {/* Simple Gift Box - using basic colors to ensure visibility */}
          <mesh castShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#0077be" emissive="#0077be" emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[1.1, 0.1, 1.1]} />
            <meshStandardMaterial color="#f8b3d0" />
          </mesh>
          <mesh position={[0, 0, 0.55]}>
            <boxGeometry args={[0.1, 1, 0.1]} />
            <meshStandardMaterial color="#f8b3d0" />
          </mesh>
          <mesh position={[0, 0, -0.55]}>
            <boxGeometry args={[0.1, 1, 0.1]} />
            <meshStandardMaterial color="#f8b3d0" />
          </mesh>
        </group>
      </Float>

      <group ref={particlesRef} visible={false}>
        {Array.from({ length: 50 }).map((_, i) => (
          <mesh key={i} userData={{ velocity: new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 10, (Math.random() - 0.5) * 10) }}>
            <sphereGeometry args={[0.05]} />
            <meshStandardMaterial color={['#0077be', '#a2d2ff', '#f8b3d0'][Math.floor(Math.random() * 3)]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
