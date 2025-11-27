'use client';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, Stars, OrbitControls, Html, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useMemo } from 'react';

function AccentTorus({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  return (
    <Float speed={1.2} rotationIntensity={1.1} floatIntensity={0.8}>
      <mesh position={position} scale={scale}>
        <torusKnotGeometry args={[0.8, 0.2, 160, 16]} />
        <meshStandardMaterial
          color="#0aa9ff"
          emissive="#00D1FF"
          emissiveIntensity={0.25}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function FrameCube({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  return (
    <Float speed={0.9} rotationIntensity={0.7} floatIntensity={0.6}>
      <mesh position={position} scale={scale} rotation={[0.4, 0.2, 0.1]}>
        <boxGeometry args={[1.6, 0.9, 0.08]} />
        <meshStandardMaterial color="#1d1d1d" metalness={0.2} roughness={0.8} />
      </mesh>
    </Float>
  );
}

function SceneContent() {
  const frames = useMemo(
    () => [
      { p: [-2.6, -0.8, -2.5], s: 1.2 },
      { p: [2.4, 0.4, -2.2], s: 1.0 },
      { p: [0.2, -1.2, -1.8], s: 0.9 },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} color="#bff1ff" />
      <Lightformer form="ring" color="#00D1FF" intensity={1.8} position={[0, 2, 2]} scale={2} />
      <AccentTorus position={[-1.2, 0.4, -1.6]} scale={1.1} />
      <AccentTorus position={[1.3, -0.3, -1.2]} scale={0.8} />
      {frames.map((f, i) => (
        <FrameCube key={i} position={f.p as [number, number, number]} scale={f.s} />
      ))}
      <Stars radius={60} depth={30} count={4000} factor={4} saturation={0} fade speed={0.6} />
      <Environment preset="studio" />
      <EffectComposer>
        <Bloom intensity={1.2} luminanceThreshold={0.2} luminanceSmoothing={0.85} />
      </EffectComposer>
      <Html position={[0, 0, 0]}>
        {/* empty - keeps r3f happy in strict mode */}
      </Html>
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
        <SceneContent />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

