"use client";

import React, { useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ─── Circular Glow Texture ────────────────────────────────────────────────────
// Creates a soft round sprite texture so particles render as glowing circles
// instead of the default Three.js squares.
function createStarTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const center = size / 2;
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0.0, "rgba(255,255,255,1.0)");
  gradient.addColorStop(0.2, "rgba(255,255,255,0.8)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.2)");
  gradient.addColorStop(1.0, "rgba(255,255,255,0.0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Canvas3DProps {
  theme?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STAR_COUNT = 8500;
const NEBULA_PARTICLE_COUNT = 1200;
const PLANET_CONFIGS = [
  {
    name: "gas-giant",
    radius: 2.8,
    orbitRadius: 22,
    orbitSpeed: 0.018,
    axisSpeed: 0.004,
    color: new THREE.Color(0xe8742a),
    emissive: new THREE.Color(0x7a2800),
    roughness: 0.6,
    metalness: 0.0,
    orbitOffset: 0,
    tiltY: 0.15,
  },
  {
    name: "ice-planet",
    radius: 1.4,
    orbitRadius: 36,
    orbitSpeed: 0.011,
    axisSpeed: 0.006,
    color: new THREE.Color(0x5ab4e8),
    emissive: new THREE.Color(0x091e40),
    roughness: 0.3,
    metalness: 0.2,
    orbitOffset: Math.PI * 0.7,
    tiltY: 0.4,
  },
  {
    name: "rocky",
    radius: 1.0,
    orbitRadius: 14,
    orbitSpeed: 0.028,
    axisSpeed: 0.008,
    color: new THREE.Color(0x8b6347),
    emissive: new THREE.Color(0x2a1400),
    roughness: 0.9,
    metalness: 0.0,
    orbitOffset: Math.PI * 1.3,
    tiltY: -0.2,
  },
  {
    name: "neon-purple",
    radius: 1.7,
    orbitRadius: 48,
    orbitSpeed: 0.007,
    axisSpeed: 0.003,
    color: new THREE.Color(0x9b35e8),
    emissive: new THREE.Color(0x3a0070),
    roughness: 0.4,
    metalness: 0.3,
    orbitOffset: Math.PI * 0.3,
    tiltY: 0.6,
  },
  {
    name: "emerald",
    radius: 1.2,
    orbitRadius: 28,
    orbitSpeed: 0.015,
    axisSpeed: 0.007,
    color: new THREE.Color(0x2ecc71),
    emissive: new THREE.Color(0x003d1a),
    roughness: 0.5,
    metalness: 0.1,
    orbitOffset: Math.PI * 1.8,
    tiltY: -0.3,
  },
];

// ─── Cyberpunk / Galaxy Scene Components ─────────────────────────────────────

function StarField() {
  const meshRef = useRef<THREE.Points>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3);
    const colors = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);

    const colorPalette = [
      new THREE.Color(1.0, 1.0, 1.0),
      new THREE.Color(0.85, 0.92, 1.0),
      new THREE.Color(0.95, 0.95, 1.0),
      new THREE.Color(0.7, 0.85, 1.0),
      new THREE.Color(1.0, 0.95, 0.85),
    ];

    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 80 + Math.random() * 120;

      positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      const brightness = 0.4 + Math.random() * 0.6;
      colors[i3]     = c.r * brightness;
      colors[i3 + 1] = c.g * brightness;
      colors[i3 + 2] = c.b * brightness;

      sizes[i] = 0.08 + Math.random() * 0.22;
    }

    return { positions, colors, sizes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);

  const starTexture = useMemo(() => createStarTexture(), []);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.45,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
      depthWrite: false,
      map: starTexture,
      alphaTest: 0.001,
      blending: THREE.AdditiveBlending,
    });
  }, [starTexture]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.003;
      meshRef.current.rotation.x += delta * 0.001;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      starTexture.dispose();
    };
  }, [geometry, material, starTexture]);

  return <points ref={meshRef} geometry={geometry} material={material} />;
}

function NebulaCloud() {
  const meshRef = useRef<THREE.Points>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(NEBULA_PARTICLE_COUNT * 3);
    const colors = new Float32Array(NEBULA_PARTICLE_COUNT * 3);
    const sizes = new Float32Array(NEBULA_PARTICLE_COUNT);

    const nebulaColors = [
      new THREE.Color(0.15, 0.08, 0.45),
      new THREE.Color(0.35, 0.05, 0.55),
      new THREE.Color(0.05, 0.15, 0.6),
      new THREE.Color(0.55, 0.08, 0.4),
      new THREE.Color(0.1, 0.35, 0.7),
    ];

    const cx = 55, cy = 20, cz = -60;

    for (let i = 0; i < NEBULA_PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const u = Math.random() * 2 - 1;
      const v = Math.random() * 2 - 1;
      const w = Math.random() * 2 - 1;
      const scale = Math.pow(Math.random(), 0.5);

      positions[i3]     = cx + u * 28 * scale;
      positions[i3 + 1] = cy + v * 14 * scale;
      positions[i3 + 2] = cz + w * 18 * scale;

      const c = nebulaColors[Math.floor(Math.random() * nebulaColors.length)];
      const alpha = 0.1 + Math.random() * 0.5;
      colors[i3]     = c.r * alpha;
      colors[i3 + 1] = c.g * alpha;
      colors[i3 + 2] = c.b * alpha;

      sizes[i] = 1.0 + Math.random() * 3.5;
    }

    return { positions, colors, sizes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);

  const nebulaTexture = useMemo(() => createStarTexture(), []);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 4.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      map: nebulaTexture,
      alphaTest: 0.001,
    });
  }, [nebulaTexture]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * 0.002;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      nebulaTexture.dispose();
    };
  }, [geometry, material, nebulaTexture]);

  return <points ref={meshRef} geometry={geometry} material={material} />;
}

interface PlanetProps {
  config: (typeof PLANET_CONFIGS)[number];
}

function Planet({ config }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const angleRef = useRef(config.orbitOffset);

  const geometry = useMemo(
    () => new THREE.SphereGeometry(config.radius, 16, 16),
    [config.radius]
  );

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: config.color,
        emissive: config.emissive,
        emissiveIntensity: 0.25,
        roughness: config.roughness,
        metalness: config.metalness,
      }),
    [config]
  );

  useFrame((_, delta) => {
    angleRef.current += delta * config.orbitSpeed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angleRef.current) * config.orbitRadius;
      groupRef.current.position.z = Math.sin(angleRef.current) * config.orbitRadius;
      groupRef.current.position.y = Math.sin(angleRef.current * 0.5) * config.tiltY * 4;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * config.axisSpeed * 60;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry} material={material} />
    </group>
  );
}

function GasGiantRings() {
  const groupRef = useRef<THREE.Group>(null!);
  const angleRef = useRef(PLANET_CONFIGS[0].orbitOffset);

  const geometry = useMemo(() => {
    return new THREE.TorusGeometry(
      PLANET_CONFIGS[0].radius * 1.7,
      PLANET_CONFIGS[0].radius * 0.18,
      4,
      32
    );
  }, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xc8824a),
        transparent: true,
        opacity: 0.45,
        roughness: 1.0,
        metalness: 0,
        depthWrite: false,
      }),
    []
  );

  useFrame((_, delta) => {
    angleRef.current += delta * PLANET_CONFIGS[0].orbitSpeed;
    if (groupRef.current) {
      groupRef.current.position.x =
        Math.cos(angleRef.current) * PLANET_CONFIGS[0].orbitRadius;
      groupRef.current.position.z =
        Math.sin(angleRef.current) * PLANET_CONFIGS[0].orbitRadius;
      groupRef.current.position.y =
        Math.sin(angleRef.current * 0.5) * PLANET_CONFIGS[0].tiltY * 4;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <group ref={groupRef} rotation={[Math.PI / 2.2, 0.3, 0]}>
      <mesh geometry={geometry} material={material} />
    </group>
  );
}

// ─── Void Scene Component ──────────────────────────────────────────────────

function VoidScene() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 400;

  const { positions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() * 2 - 1) * 45;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 30;
      positions[i * 3 + 2] = -25 + (Math.random() * 2 - 1) * 15;
    }
    return { positions };
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#4b5563"
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </points>
  );
}

// ─── Matrix Rain Scene Component ─────────────────────────────────────────────

function MatrixScene() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 1200;

  const { positions, speeds, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() * 2 - 1) * 35;
      positions[i * 3 + 1] = Math.random() * 40 - 20;
      positions[i * 3 + 2] = -15 + (Math.random() * 2 - 1) * 10;

      speeds[i] = 5.0 + Math.random() * 7.5;

      colors[i * 3]     = 0;
      colors[i * 3 + 1] = 0.4 + Math.random() * 0.6;
      colors[i * 3 + 2] = 0;
    }
    return { positions, speeds, colors };
  }, []);

  useFrame((_, delta) => {
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const idxY = i * 3 + 1;
      pos[idxY] -= delta * speeds[i];
      if (pos[idxY] < -20) {
        pos[idxY] = 20;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.25}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ─── Solar Star Scene Component ──────────────────────────────────────────────

function SolarScene() {
  const sunRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);
  const count = 1600;

  const { positions, angles, speeds, radii } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const angles = new Float32Array(count);
    const speeds = new Float32Array(count);
    const radii = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      angles[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.12 + Math.random() * 0.38;
      radii[i] = 6 + Math.random() * 16;

      positions[i * 3]     = Math.cos(angles[i]) * radii[i];
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 2.0;
      positions[i * 3 + 2] = Math.sin(angles[i]) * radii[i] - 12;
    }
    return { positions, angles, speeds, radii };
  }, []);

  useFrame((_, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.08;
      sunRef.current.rotation.x += delta * 0.04;
    }

    const pos = particlesRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      angles[i] += delta * speeds[i];
      const i3 = i * 3;
      pos[i3]     = Math.cos(angles[i]) * radii[i];
      pos[i3 + 2] = Math.sin(angles[i]) * radii[i] - 12;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <mesh ref={sunRef} position={[0, 0, -12]}>
        <sphereGeometry args={[3.2, 16, 16]} />
        <meshBasicMaterial color="#ffbb00" />
      </mesh>
      <pointLight position={[0, 0, -12]} intensity={2.2} color="#ff8800" distance={60} />
      
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          color="#ff9d00"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// ─── Synthwave Grid Scene Component ──────────────────────────────────────────

function SynthwaveScene() {
  const gridRef = useRef<THREE.GridHelper>(null!);
  const sunRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.getElapsedTime() * 7.5) % 2;
    }
    if (sunRef.current) {
      sunRef.current.rotation.y = state.clock.getElapsedTime() * 0.12;
    }
  });

  return (
    <group>
      <gridHelper
        ref={gridRef}
        args={[100, 50, "#ff007f", "#3b0764"]}
        position={[0, -5, -20]}
        rotation={[0, 0, 0]}
      />
      <mesh ref={sunRef} position={[0, 4.5, -45]}>
        <sphereGeometry args={[11, 16, 16]} />
        <meshBasicMaterial color="#ff007f" />
      </mesh>
      <pointLight position={[0, 4.5, -35]} intensity={1.6} color="#e100ff" distance={90} />
    </group>
  );
}

// ─── Circuit Board Scene Component ───────────────────────────────────────────

function CircuitBoardScene() {
  const lineRef = useRef<THREE.LineSegments>(null!);
  const pulsesRef = useRef<THREE.Points>(null!);

  const { paths, linePositions, pulseCount } = useMemo(() => {
    const paths: THREE.Vector3[][] = [];
    const linePositions: number[] = [];

    const addSegment = (p1: THREE.Vector3, p2: THREE.Vector3) => {
      linePositions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    };

    // Generate 26 tracks across screen depth
    for (let i = 0; i < 26; i++) {
      const path: THREE.Vector3[] = [];
      let current = new THREE.Vector3(
        (Math.random() * 2 - 1) * 35,
        (Math.random() * 2 - 1) * 20,
        -15 + (Math.random() * 2 - 1) * 10
      );
      path.push(current.clone());

      const steps = 4 + Math.floor(Math.random() * 3);
      for (let s = 0; s < steps; s++) {
        const next = current.clone();
        const dir = Math.floor(Math.random() * 6);
        const len = 5 + Math.random() * 8;

        if (dir === 0) { next.x += len; }
        else if (dir === 1) { next.x -= len; }
        else if (dir === 2) { next.y += len; }
        else if (dir === 3) { next.y -= len; }
        else if (dir === 4) {
          next.x += len;
          next.y += len;
        } else {
          next.x -= len;
          next.y -= len;
        }

        addSegment(current, next);
        current.copy(next);
        path.push(current.clone());
      }
      paths.push(path);
    }

    // Generate tracks radiating directly from the central CPU chip
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 10) {
      const start = new THREE.Vector3(Math.cos(angle) * 3, Math.sin(angle) * 3, -5);
      const mid = new THREE.Vector3(Math.cos(angle) * 6, Math.sin(angle) * 6, -5);
      const end = new THREE.Vector3(
        Math.cos(angle) * 14 + (Math.random() * 2 - 1) * 3,
        Math.sin(angle) * 14 + (Math.random() * 2 - 1) * 3,
        -5
      );
      addSegment(start, mid);
      addSegment(mid, end);
      paths.push([start, mid, end]);
    }

    return { paths, linePositions: new Float32Array(linePositions), pulseCount: paths.length };
  }, []);

  const particlesState = useMemo(() => {
    return Array.from({ length: pulseCount }, (_, idx) => ({
      pathIdx: idx,
      progress: Math.random(),
      speed: 0.15 + Math.random() * 0.22,
      // Circuit pulses matching Vigilant's orange & cyan logo branding
      color: idx % 3 === 0 ? new THREE.Color(0xff8c00) : new THREE.Color(0x00f2ff),
    }));
  }, [pulseCount]);

  const { pulsePositions, pulseColors } = useMemo(() => {
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseColors = new Float32Array(pulseCount * 3);
    return { pulsePositions, pulseColors };
  }, [pulseCount]);

  useFrame((_, delta) => {
    if (lineRef.current) {
      lineRef.current.rotation.z = Math.sin(_.clock.getElapsedTime() * 0.05) * 0.02;
    }

    for (let i = 0; i < pulseCount; i++) {
      const state = particlesState[i];
      state.progress += delta * state.speed;
      if (state.progress >= 1.0) {
        state.progress = 0;
      }

      const path = paths[state.pathIdx];
      const segmentCount = path.length - 1;
      const progressOnPath = state.progress * segmentCount;
      const segmentIdx = Math.min(Math.floor(progressOnPath), segmentCount - 1);
      const segmentProgress = progressOnPath - segmentIdx;

      const pStart = path[segmentIdx];
      const pEnd = path[segmentIdx + 1] || pStart;

      const currentPos = new THREE.Vector3().lerpVectors(pStart, pEnd, segmentProgress);

      const i3 = i * 3;
      pulsePositions[i3]     = currentPos.x;
      pulsePositions[i3 + 1] = currentPos.y;
      pulsePositions[i3 + 2] = currentPos.z;

      pulseColors[i3]     = state.color.r;
      pulseColors[i3 + 1] = state.color.g;
      pulseColors[i3 + 2] = state.color.b;
    }

    if (pulsesRef.current) {
      pulsesRef.current.geometry.attributes.position.needsUpdate = true;
      pulsesRef.current.geometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Central CPU processor block representing the core logo power */}
      <mesh position={[0, 0, -5.1]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[4.2, 4.2, 0.2]} />
        <meshStandardMaterial
          color="#030c2c"
          roughness={0.2}
          metalness={0.85}
          emissive="#00144d"
          emissiveIntensity={0.25}
        />
      </mesh>
      
      <lineSegments position={[0, 0, -5]}>
        <edgesGeometry args={[new THREE.BoxGeometry(4.2, 4.2, 0.2)]} />
        <lineBasicMaterial color="#00f2ff" linewidth={2} />
      </lineSegments>
      
      <mesh position={[0, 0, -5]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial color="#000e33" transparent opacity={0.65} />
      </mesh>

      {/* PCB circuit track wireframes */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#043cb3"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Glowing cyan and orange data pulses */}
      <points ref={pulsesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[pulseColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.35}
          vertexColors={true}
          transparent={true}
          opacity={0.95}
          sizeAttenuation={true}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// ─── Camera and Controls Components ──────────────────────────────────────────

function ParallaxCamera() {
  const { camera } = useThree();
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    targetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
    targetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useFrame(() => {
    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.01;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.01;

    camera.position.x = currentRef.current.x * 3.5;
    camera.position.y = currentRef.current.y * 1.8 + 2;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneLights({ theme }: { theme: string }) {
  let ambientColor = "#1a1a3e";
  let dirColor1 = "#fff8e8";
  let dirColor2 = "#4060ff";

  if (theme === "matrix") {
    ambientColor = "#002000";
    dirColor1 = "#00ff33";
    dirColor2 = "#052e16";
  } else if (theme === "solar") {
    ambientColor = "#2a0800";
    dirColor1 = "#ff9a00";
    dirColor2 = "#b44309";
  } else if (theme === "synthwave") {
    ambientColor = "#2b0754";
    dirColor1 = "#ff007f";
    dirColor2 = "#7c3aed";
  } else if (theme === "circuit") {
    ambientColor = "#020f38";
    dirColor1 = "#00f2ff";
    dirColor2 = "#0537b0";
  } else if (theme === "peacock") {
    ambientColor = "#022c22";
    dirColor1 = "#06b6d4";
    dirColor2 = "#d97706";
  }

  return (
    <>
      <ambientLight intensity={theme === "obsidian" ? 0.02 : 0.08} color={ambientColor} />
      <directionalLight
        position={[40, 20, 10]}
        intensity={theme === "obsidian" ? 0.1 : 1.4}
        color={dirColor1}
      />
      <directionalLight
        position={[-30, -10, -20]}
        intensity={theme === "obsidian" ? 0.05 : 0.2}
        color={dirColor2}
      />
    </>
  );
}

function FrameRateLimiter({ fps = 24 }: { fps?: number }) {
  const lastFrameTime = useRef(0);
  const interval = 1 / fps;

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (elapsed - lastFrameTime.current < interval) {
      return;
    }
    lastFrameTime.current = elapsed;
  });

  return null;
}

// ─── Floating Peacock Feather Particle Field Scene ──────────────────────────────
function PeacockField() {
  const meshRef = useRef<THREE.Points>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const count = 450; // soft and elegant
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Peacock feather shades: Emerald Green, Deep Teal, Electric Cyan, Gold/Bronze, Indigo
    const colorPalette = [
      new THREE.Color(0.06, 0.72, 0.51), // Emerald green (#10b981)
      new THREE.Color(0.05, 0.58, 0.53), // Teal (#0d9488)
      new THREE.Color(0.02, 0.71, 0.83), // Electric cyan (#06b6d4)
      new THREE.Color(0.85, 0.47, 0.02), // Gold/Amber (#d97706)
      new THREE.Color(0.31, 0.14, 0.73), // Violet/Indigo (#7c3aed)
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Spherical distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 + Math.random() * 85;

      positions[i3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i3]     = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      sizes[i] = 0.25 + Math.random() * 0.5;
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle wavy floating rotation
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.004;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.002;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.15) * 1.5;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);

  const starTexture = useMemo(() => createStarTexture(), []);

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.7}
        vertexColors={true}
        transparent={true}
        opacity={0.5}
        map={starTexture}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── Exported Canvas3D Component ─────────────────────────────────────────────

export default function Canvas3D({ theme = "cyberpunk" }: Canvas3DProps) {
  let clearColor = "#020408";
  if (theme === "obsidian") clearColor = "#010103";
  else if (theme === "matrix") clearColor = "#000300";
  else if (theme === "solar") clearColor = "#070200";
  else if (theme === "synthwave") clearColor = "#0d0214";
  else if (theme === "circuit") clearColor = "#000518";
  else if (theme === "peacock") clearColor = "transparent";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -10,
        pointerEvents: "none",
        background: theme === "peacock"
          ? "radial-gradient(circle at 60% 35%, #0c4a6e 0%, #064e3b 25%, #1e1b4b 60%, #030712 100%)"
          : clearColor,
      }}
    >
      <Canvas
        camera={{ position: [0, 2, 8], fov: 75, near: 0.1, far: 350 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: theme === "peacock",
          powerPreference: "high-performance",
          depth: true,
        }}
        style={{ background: theme === "peacock" ? "transparent" : clearColor }}
        onCreated={({ gl }) => {
          if (theme === "peacock") {
            gl.setClearColor(new THREE.Color("#030712"), 0);
          } else {
            gl.setClearColor(new THREE.Color(clearColor), 1);
          }
        }}
        key={theme}
      >
        <fog attach="fog" args={[theme === "peacock" ? "#030712" : clearColor, 80, 260]} />
        
        <SceneLights theme={theme} />
        <FrameRateLimiter fps={24} />
        <ParallaxCamera />

        {theme === "obsidian" && <VoidScene />}
        {theme === "matrix" && <MatrixScene />}
        {theme === "solar" && <SolarScene />}
        {theme === "synthwave" && <SynthwaveScene />}
        {theme === "circuit" && <CircuitBoardScene />}
        {theme === "peacock" && <PeacockField />}
        {theme === "cyberpunk" && (
          <>
            <StarField />
            <NebulaCloud />
            {PLANET_CONFIGS.map((cfg) => (
              <Planet key={cfg.name} config={cfg} />
            ))}
            <GasGiantRings />
          </>
        )}
      </Canvas>
    </div>
  );
}
