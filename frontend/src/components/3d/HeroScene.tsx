import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere: React.FC<{ position: [number, number, number]; color: string; speed?: number; distort?: number }> = ({
  position,
  color,
  speed = 1,
  distort = 0.3,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FloatingGeometry: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#c8a03c" />
      
      <AnimatedSphere position={[-3, 1, -2]} color="#1e3a5f" speed={0.8} distort={0.4} />
      <AnimatedSphere position={[3, -1, -3]} color="#c8a03c" speed={1.2} distort={0.3} />
      <AnimatedSphere position={[0, 2, -4]} color="#2d5a87" speed={0.6} distort={0.5} />
    </>
  );
};

const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <FloatingGeometry />
      </Canvas>
    </div>
  );
};

export default HeroScene;
