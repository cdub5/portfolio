
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, PerspectiveCamera, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ChromeLiquidOrb = ({ position, color, size, speed, distort, scrollOffset }: { 
  position: [number, number, number], 
  color: string, 
  size: number, 
  speed: number, 
  distort: number,
  scrollOffset: number
}) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const currentScroll = useRef(0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const targetScroll = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1);
    
    currentScroll.current = THREE.MathUtils.lerp(currentScroll.current, targetScroll, 0.05);
    
    // Complex organic movement
    meshRef.current.position.y = position[1] + Math.sin(t * speed * 0.5) * 0.5 + (currentScroll.current * scrollOffset);
    meshRef.current.position.x = position[0] + Math.cos(t * speed * 0.3) * 0.4;
    meshRef.current.position.z = position[2] + Math.sin(t * 0.2) * 1;
    
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.z = currentScroll.current * Math.PI;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 128, 128]} />
      <MeshDistortMaterial
        color={color}
        speed={speed * 2}
        distort={distort}
        radius={1}
        metalness={1}
        roughness={0.05}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </mesh>
  );
};

const DigitalFloor = () => {
  const gridRef = useRef<THREE.Group>(null!);
  const currentScroll = useRef(0);

  useFrame(() => {
    const targetScroll = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1);
    currentScroll.current = THREE.MathUtils.lerp(currentScroll.current, targetScroll, 0.05);
    
    gridRef.current.position.z = -10 + currentScroll.current * 15;
    gridRef.current.rotation.x = -Math.PI / 2.5 + (currentScroll.current * 0.1);
  });

  return (
    <group ref={gridRef} position={[0, -8, -10]} rotation={[-Math.PI / 2.5, 0, 0]}>
      <gridHelper args={[120, 50, '#1e40af', '#020617']} />
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshBasicMaterial color="#020617" transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

const Scene: React.FC = () => {
  return (
    <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />
      <color attach="background" args={['#010411']} />
      <fog attach="fog" args={['#010411', 8, 30]} />
      
      {/* Lighting for Chrome Effect */}
      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <pointLight position={[15, 15, 10]} intensity={3} color="#3b82f6" />
      <pointLight position={[-15, -15, 10]} intensity={2} color="#06b6d4" />
      <spotLight position={[0, 20, 10]} angle={0.5} penumbra={1} intensity={5} color="#ffffff" />

      <Float speed={2} rotationIntensity={0.8} floatIntensity={2}>
        <ChromeLiquidOrb 
          position={[6, 3, -4]} 
          color="#2563eb" 
          size={3.2} 
          speed={1.2} 
          distort={0.4} 
          scrollOffset={6} 
        />
      </Float>
      
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2.5}>
        <ChromeLiquidOrb 
          position={[-7, -2, -6]} 
          color="#1e40af" 
          size={2.8} 
          speed={0.8} 
          distort={0.6} 
          scrollOffset={4} 
        />
      </Float>

      <Float speed={3} rotationIntensity={0.5} floatIntensity={1.5}>
        <ChromeLiquidOrb 
          position={[-1, 6, -8]} 
          color="#0891b2" 
          size={1.8} 
          speed={1.5} 
          distort={0.3} 
          scrollOffset={10} 
        />
      </Float>

      {/* Tiny background particles/blobs for depth */}
      <Float speed={4} rotationIntensity={2} floatIntensity={3}>
        <ChromeLiquidOrb 
          position={[10, -5, -12]} 
          color="#1e3a8a" 
          size={1.2} 
          speed={2} 
          distort={0.7} 
          scrollOffset={2} 
        />
      </Float>

      <DigitalFloor />
    </Canvas>
  );
};

export default Scene;
