"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const TEAL = "#2dd4bf";
const CYAN = "#22d3ee";
const BLUE = "#3b82f6";

function Rig({ children }) {
  const group = useRef();
  useFrame((state, dt) => {
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.5, 3, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.35, 3, dt);
  });
  return <group ref={group}>{children}</group>;
}

function Ring({ radius, tilt, speed, color, tube = 0.012, nodes = 3 }) {
  const ref = useRef();
  const nodeAngles = useMemo(
    () => Array.from({ length: nodes }, (_, i) => (i / nodes) * Math.PI * 2),
    [nodes]
  );
  useFrame((_, dt) => {
    ref.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[radius, tube, 12, 160]} />
          <meshBasicMaterial color={color} transparent opacity={0.55} />
        </mesh>
        {nodeAngles.map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
            <sphereGeometry args={[0.065, 20, 20]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Shape({ position, kind, color, scale = 0.2, speed = 0.6 }) {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.x += dt * speed;
    ref.current.rotation.y += dt * speed * 0.8;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.1} position={position}>
      <mesh ref={ref} scale={scale}>
        {kind === "box" && <boxGeometry args={[1, 1, 1]} />}
        {kind === "octa" && <octahedronGeometry args={[0.85]} />}
        {kind === "tetra" && <tetrahedronGeometry args={[0.95]} />}
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={30} color={CYAN} />
      <pointLight position={[-4, -3, 2]} intensity={22} color={TEAL} />
      <Rig>
        <Ring radius={1.95} tilt={[1.25, 0.2, 0]} speed={0.35} color={TEAL} nodes={3} />
        <Ring radius={2.25} tilt={[-0.5, 1.1, 0.4]} speed={-0.28} color={CYAN} nodes={2} />
        <Ring radius={2.55} tilt={[0.3, -0.9, 1.2]} speed={0.2} color={BLUE} tube={0.008} nodes={4} />
        <Shape position={[-2.3, 1.4, 0.8]} kind="box" color={TEAL} scale={0.26} />
        <Shape position={[2.4, 1.1, 0.6]} kind="octa" color={CYAN} scale={0.3} speed={0.8} />
        <Shape position={[2.1, -1.7, 0.9]} kind="tetra" color={BLUE} scale={0.28} />
        <Shape position={[-2.1, -1.5, 0.7]} kind="octa" color={TEAL} scale={0.2} speed={0.5} />
        <Shape position={[0.2, 2.5, 0.2]} kind="box" color={CYAN} scale={0.16} speed={1} />
        <Sparkles count={60} scale={[6, 6, 4]} size={2.4} speed={0.35} color={CYAN} opacity={0.7} />
      </Rig>
    </>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.6], fov: 42 }}
      dpr={[1, 1.75]}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
