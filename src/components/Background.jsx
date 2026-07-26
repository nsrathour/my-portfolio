import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Stars({ count = 1500 }) {
  const pointsRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // spread stars across a wide box so they're visible while scrolling
      arr[i * 3] = (Math.random() - 0.5) * 30;       // x
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30;   // y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5; // z (mostly behind camera plane)
    }
    return arr;
  }, [count]);

  // subtle sizes/opacity variation for depth
  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) arr[i] = Math.random() * 1.5 + 0.3;
    return arr;
  }, [count]);

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.01;
      pointsRef.current.rotation.x = t * 0.004;

      // gentle parallax toward cursor
      mouseRef.current.x += (mouse.x - mouseRef.current.x) * 0.02;
      mouseRef.current.y += (mouse.y - mouseRef.current.y) * 0.02;
      pointsRef.current.position.x = mouseRef.current.x * 0.3;
      pointsRef.current.position.y = mouseRef.current.y * 0.2;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8891a8"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}

export default function StarfieldBackground() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        background: "#05070d",
      }}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ alpha: true }}>
        <Stars count={1500} />
      </Canvas>
    </div>
  );
}