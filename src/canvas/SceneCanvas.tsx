"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Line, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

import { usePortfolioStore } from "@/store/usePortfolioStore";

function PastScene() {
  const group = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.28, 0.03);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.18, 0.03);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 6]} intensity={18} color="#00AEEF" />
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[2.4, 1.3, 1.1]} />
          <meshStandardMaterial color="#123657" metalness={0.4} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.35, 0.58]}>
          <boxGeometry args={[1.6, 0.85, 0.1]} />
          <meshStandardMaterial color="#9AE6FF" emissive="#00AEEF" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, -1.05, 0]} rotation={[-0.2, 0, 0]}>
          <cylinderGeometry args={[2.6, 2.9, 0.25, 32]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      </Float>
    </group>
  );
}

function PresentScene() {
  const points = useMemo(() => Array.from({ length: 36 }, (_, index) => {
    const angle = (index / 36) * Math.PI * 2;
    const radius = 2.1 + Math.sin(index) * 0.5;
    return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(index * 1.4) * 1.2, Math.sin(angle) * radius);
  }), []);
  const group = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += 0.003;
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * 0.8, 0.02);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, state.pointer.y * 0.4, 0.02);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 4]} intensity={24} color="#00AEEF" />
      <pointLight position={[-4, -2, 2]} intensity={12} color="#FFD700" />
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.08 + (index % 4) * 0.015, 24, 24]} />
          <meshStandardMaterial color={index % 5 === 0 ? "#FFD700" : "#9AE6FF"} emissive={index % 5 === 0 ? "#FFD700" : "#00AEEF"} emissiveIntensity={0.7} />
        </mesh>
      ))}
      {points.map((point, index) => {
        const next = points[(index + 5) % points.length];
        return <Line key={`line-${index}`} points={[point, next]} color={index % 3 === 0 ? "#FFD700" : "#00AEEF"} lineWidth={1.2} transparent opacity={0.35} />;
      })}
    </group>
  );
}

function FutureScene() {
  const group = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += 0.0025;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.2, 0.025);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 4, 6]} intensity={20} color="#E60012" />
      <pointLight position={[3, -2, -2]} intensity={14} color="#FFD700" />
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1.2}>
        <mesh>
          <torusKnotGeometry args={[1.25, 0.32, 160, 24]} />
          <meshStandardMaterial color="#91E4FF" metalness={0.75} roughness={0.12} emissive="#00AEEF" emissiveIntensity={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.03, 16, 120]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

function TimelineScene() {
  const timelineState = usePortfolioStore((state) => state.timelineState);

  return (
    <>
      <color attach="background" args={["#030712"]} />
      <fog attach="fog" args={["#030712", 7, 16]} />
      <Stars radius={70} depth={40} count={2600} factor={4} saturation={0} fade speed={0.8} />
      {timelineState === "PAST" ? <PastScene /> : null}
      {timelineState === "PRESENT" ? <PresentScene /> : null}
      {timelineState === "FUTURE" ? <FutureScene /> : null}
      <Environment preset="night" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.25} />
    </>
  );
}

export function SceneCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 7], fov: 42 }} dpr={[1, 1.75]}>
        <Suspense fallback={null}>
          <TimelineScene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,rgba(0,174,239,0.28),transparent_24%),radial-gradient(circle_at_80%_14%,rgba(255,215,0,0.14),transparent_20%),radial-gradient(circle_at_88%_26%,rgba(230,0,18,0.18),transparent_22%),radial-gradient(circle_at_50%_88%,rgba(0,174,239,0.1),transparent_28%),linear-gradient(180deg,rgba(3,7,18,0.08),rgba(3,7,18,0.82))]" />
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "96px 96px" }} />
    </div>
  );
}
