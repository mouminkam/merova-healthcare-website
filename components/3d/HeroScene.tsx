"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useSpring, animated } from "@react-spring/three";
import * as THREE from "three";

const TUBE_RADIUS = 0.01;
const TUBE_SEGMENTS = 128;
const MIN_RING_OPACITY = 0.10;

interface HeroSceneProps {
  scrollProgress: number;
}

function createRingGeometry(radius: number) {
  const ellipse = new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0);
  const points = ellipse
    .getPoints(TUBE_SEGMENTS)
    .map((p) => new THREE.Vector3(p.x, p.y, 0));
  const curve = new THREE.CatmullRomCurve3(points, true);
  return new THREE.TubeGeometry(curve, TUBE_SEGMENTS, TUBE_RADIUS, 8, true);
}

function OrbitalRing({
  radius,
  color,
  rotationAxis,
  animatedPosition,
  opacity,
}: {
  radius: number;
  color: string;
  rotationAxis: [number, number, number];
  animatedPosition: [number, number, number];
  opacity: number;
}) {
  const geometry = useMemo(() => createRingGeometry(radius), [radius]);
  const ringOpacity = opacity > 0 ? Math.max(opacity, MIN_RING_OPACITY) : 0;

  return (
    <animated.group position={animatedPosition}>
      <mesh rotation={rotationAxis} geometry={geometry} renderOrder={1}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.35}
          transparent
          opacity={ringOpacity}
          metalness={0.1}
          roughness={0.4}
          depthWrite
        />
      </mesh>
    </animated.group>
  );
}

function ConnectingNodes({ opacity }: { opacity: number }) {
  const nodesRef = useRef<THREE.Points>(null);

  const particlesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(30 * 3);

    for (let i = 0; i < 30; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 1.5 + Math.random() * 0.5;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <points ref={nodesRef} renderOrder={0}>
      <primitive object={particlesGeometry} attach="geometry" />
      <pointsMaterial
        size={0.03}
        color="#E8927C"
        transparent
        opacity={opacity * 0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

const RING1_ROTATION: [number, number, number] = [Math.PI / 3, 0, 0];
const RING2_ROTATION: [number, number, number] = [0, Math.PI / 4, Math.PI / 6];
const RING3_ROTATION: [number, number, number] = [-Math.PI / 4, Math.PI / 3, 0];

function AbstractSphere({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const mousePosition = useRef({ x: 0, y: 0 });
  const baseRotationY = useRef(0);

  const { ring1Pos, ring2Pos, ring3Pos, opacity } = useSpring({
    ring1Pos: scrollProgress > 0.6 ? [0, 3, -5] : [0, 0, 0],
    ring2Pos: scrollProgress > 0.6 ? [-4, -2, -5] : [0, 0, 0],
    ring3Pos: scrollProgress > 0.6 ? [4, -2, -5] : [0, 0, 0],
    opacity: scrollProgress > 0.6 ? 0 : 1,
    config: { mass: 1, tension: 120, friction: 20 },
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mousePosition.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      baseRotationY.current += 0.003;

      const targetY = baseRotationY.current + mousePosition.current.x * 0.15;
      const targetX = mousePosition.current.y * 0.15;

      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const ringOpacity = opacity.get();

  return (
    <group ref={groupRef}>
      <OrbitalRing
        radius={1.8}
        color="#7B1F35"
        rotationAxis={RING1_ROTATION}
        animatedPosition={ring1Pos.get() as [number, number, number]}
        opacity={ringOpacity}
      />

      <OrbitalRing
        radius={1.6}
        color="#E8927C"
        rotationAxis={RING2_ROTATION}
        animatedPosition={ring2Pos.get() as [number, number, number]}
        opacity={ringOpacity}
      />

      <OrbitalRing
        radius={1.4}
        color="#5C5A78"
        rotationAxis={RING3_ROTATION}
        animatedPosition={ring3Pos.get() as [number, number, number]}
        opacity={ringOpacity}
      />

      <mesh renderOrder={2}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshBasicMaterial
          color="#E8927C"
          transparent
          opacity={ringOpacity > 0 ? Math.max(ringOpacity * 0.9, MIN_RING_OPACITY * 0.9) : 0}
        />
      </mesh>

      <ConnectingNodes opacity={ringOpacity} />
    </group>
  );
}

export function HeroScene({ scrollProgress }: HeroSceneProps) {
  return (
    <div className="absolute inset-0 hidden lg:block">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <AbstractSphere scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}

export function HeroSceneMobile() {
  return (
    <div className="absolute inset-0 flex items-center justify-center lg:hidden">
      <svg
        width="280"
        height="280"
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-30"
      >
        <ellipse
          cx="140"
          cy="140"
          rx="100"
          ry="40"
          stroke="#7B1F35"
          strokeWidth="2.5"
          fill="none"
          transform="rotate(-20 140 140)"
        />
        <ellipse
          cx="140"
          cy="140"
          rx="90"
          ry="50"
          stroke="#E8927C"
          strokeWidth="2.5"
          fill="none"
          transform="rotate(30 140 140)"
        />
        <ellipse
          cx="140"
          cy="140"
          rx="80"
          ry="45"
          stroke="#5C5A78"
          strokeWidth="2.5"
          fill="none"
          transform="rotate(-50 140 140)"
        />
        <circle cx="140" cy="140" r="8" fill="#E8927C" />
        <circle cx="180" cy="120" r="3" fill="#E8927C" opacity="0.6" />
        <circle cx="100" cy="160" r="3" fill="#7B1F35" opacity="0.6" />
        <circle cx="160" cy="180" r="3" fill="#5C5A78" opacity="0.6" />
      </svg>
    </div>
  );
}
