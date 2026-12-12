"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;

  varying float vElevation;
  varying vec2 vUv;
  varying float vDistFromPointer;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Multi-layered cinematic fluid waves
    float wave1 = sin(pos.x * 0.42 + uTime * 0.55) * cos(pos.y * 0.36 + uTime * 0.35) * 0.92;
    float wave2 = sin(pos.x * 0.85 - uTime * 0.42 + pos.y * 0.55) * 0.42;
    float wave3 = cos(pos.x * 0.24 - pos.y * 0.68 + uTime * 0.28) * 0.55;
    float ripple = sin((pos.x * 1.35 + pos.y * 1.1) - uTime * 0.72) * 0.14;

    // Interactive pointer lift
    vec2 pointerWorld = vec2(uPointer.x * 9.5, uPointer.y * 5.2);
    float dist = length(pos.xy - pointerWorld);
    float pointerLift = exp(-dist * dist * 0.085) * 0.75;
    vDistFromPointer = dist;

    float elevation = wave1 + wave2 + wave3 + ripple + pointerLift;
    pos.z += elevation - uScroll * 1.2;

    vElevation = elevation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;

  varying float vElevation;
  varying vec2 vUv;
  varying float vDistFromPointer;

  void main() {
    // Normalize elevation for rich shading
    float h = clamp((vElevation + 1.6) / 3.4, 0.0, 1.0);

    vec3 deepObsidian = vec3(0.035, 0.043, 0.047);
    vec3 slateTeal    = vec3(0.065, 0.145, 0.125);
    vec3 emerald      = vec3(0.368, 0.788, 0.643);
    vec3 softMint     = vec3(0.68, 0.94, 0.84);

    // Base metallic liquid gradient
    vec3 color = mix(deepObsidian, slateTeal, smoothstep(0.15, 0.68, h));
    color = mix(color, emerald, smoothstep(0.58, 0.95, h) * 0.58);

    // Architectural topographic contour lines along elevation
    float contourFreq = 11.0;
    float linePattern = abs(fract(vElevation * contourFreq * 0.25) - 0.5);
    float contour = 1.0 - smoothstep(0.0, 0.045, linePattern);
    float contourStrength = contour * smoothstep(0.22, 0.85, h) * 0.52;

    // Fine flowing longitude/latitude grid sheen
    float gridX = 1.0 - smoothstep(0.0, 0.025, abs(fract(vUv.x * 34.0) - 0.5));
    float gridY = 1.0 - smoothstep(0.0, 0.025, abs(fract(vUv.y * 22.0) - 0.5));
    float fineGrid = max(gridX, gridY) * 0.12 * smoothstep(0.15, 0.9, h);

    // Pointer proximity shimmer
    float pointerGlow = exp(-vDistFromPointer * 0.35) * 0.26;

    color += emerald * (contourStrength + fineGrid);
    color += softMint * (pow(h, 4.0) * 0.28 + pointerGlow * 0.45);

    // Seamless edge vignette fade into #0b0c0d
    float edgeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    float edgeY = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
    float alpha = edgeX * edgeY * (0.28 + h * 0.55 + contourStrength * 0.35);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
  }
`;

function LiquidWaveField({ reducedMotion }) {
  const matRef = useRef();
  const pointsRef = useRef();
  const smoothPointer = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/render
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 1.7) * 43758.5453;
      const s3 = Math.sin(i * 39.425 + 3.1) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      arr[i * 3] = (r1 - 0.5) * 20;
      arr[i * 3 + 1] = (r2 - 0.5) * 9 - 0.6;
      arr[i * 3 + 2] = (r3 - 0.5) * 5 - 1.5;
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    const scrollProgress =
      typeof window !== "undefined"
        ? Math.min(1, window.scrollY / Math.max(window.innerHeight, 1))
        : 0;

    if (!reducedMotion) {
      smoothPointer.current.x = THREE.MathUtils.damp(smoothPointer.current.x, state.pointer.x, 3.2, dt);
      smoothPointer.current.y = THREE.MathUtils.damp(smoothPointer.current.y, state.pointer.y, 3.2, dt);
    }

    if (matRef.current) {
      if (!reducedMotion) {
        matRef.current.uniforms.uTime.value += dt * 0.9;
      }
      matRef.current.uniforms.uPointer.value.copy(smoothPointer.current);
      matRef.current.uniforms.uScroll.value = THREE.MathUtils.damp(
        matRef.current.uniforms.uScroll.value,
        scrollProgress,
        4,
        dt
      );
    }

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += dt * 0.015;
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.18 - scrollProgress * 0.6;
    }
  });

  return (
    <>
      {/* Primary architectural 3D liquid wave surface */}
      <mesh rotation={[-1.06, 0.03, -0.08]} position={[0, -1.65, -1.6]}>
        <planeGeometry args={[26, 15, 160, 96]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Atmospheric floating micro-dust */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7be0bc"
          size={0.045}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export default function HeroWaves3D() {
  const hostRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);

    const el = hostRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      return () => mq.removeEventListener?.("change", onChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      mq.removeEventListener?.("change", onChange);
    };
  }, []);

  return (
    <div ref={hostRef} className="s-hero__waves" aria-hidden="true">
      <Canvas
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.6, 8.2], fov: 44 }}
        dpr={[1, 1.5]}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ background: "transparent", width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <LiquidWaveField reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
