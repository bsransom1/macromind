"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const DIST_THRESHOLD = 16;
const DIST_THRESHOLD_SQ = DIST_THRESHOLD * DIST_THRESHOLD;
const LERP_FACTOR = 0.03;
const MAX_TILT = 0.08;

function useIsMobile() {
  const isMobile = useRef(false);
  useEffect(() => {
    isMobile.current = window.innerWidth < 768;
    const onResize = () => {
      isMobile.current = window.innerWidth < 768;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return isMobile;
}

function Particles({ count }: { count: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isMobile = useIsMobile();
  const { size } = useThree();

  const actualCount = isMobile.current ? 90 : count;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (isMobile.current) return;
      mouse.current.x = (e.clientX / size.width - 0.5) * 2;
      mouse.current.y = (e.clientY / size.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [size.width, size.height, isMobile]);

  const positions = useMemo(() => {
    const arr = new Float32Array(actualCount * 3);
    for (let i = 0; i < actualCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 110;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 64;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return arr;
  }, [actualCount]);

  const linePositions = useMemo(() => {
    const verts: number[] = [];
    for (let i = 0; i < actualCount; i++) {
      const ax = positions[i * 3];
      const ay = positions[i * 3 + 1];
      const az = positions[i * 3 + 2];
      for (let j = i + 1; j < actualCount; j++) {
        const dx = ax - positions[j * 3];
        const dy = ay - positions[j * 3 + 1];
        const dz = az - positions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < DIST_THRESHOLD_SQ) {
          verts.push(ax, ay, az, positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        }
      }
    }
    return new Float32Array(verts);
  }, [positions, actualCount]);

  const pointsGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  const linesGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    return geo;
  }, [linePositions]);

  useFrame(() => {
    const g = groupRef.current;
    if (!g) return;
    g.rotation.y += 0.00025;
    g.rotation.x += 0.00008;
    if (!isMobile.current) {
      const tY = mouse.current.x * MAX_TILT;
      const tX = mouse.current.y * MAX_TILT;
      g.rotation.x += (tX - g.rotation.x) * LERP_FACTOR;
      g.rotation.y += (tY - g.rotation.y) * LERP_FACTOR;
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={pointsGeo}>
        <pointsMaterial
          color="#00FFB2"
          size={0.35}
          sizeAttenuation
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </points>
      <lineSegments geometry={linesGeo}>
        <lineBasicMaterial
          color="#7B61FF"
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function ParticleMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 75], fov: 60, near: 0.1, far: 300 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <Particles count={200} />
        </Suspense>
      </Canvas>
    </div>
  );
}
