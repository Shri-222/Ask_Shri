import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef, Suspense } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

// Dark glowing orb — a near-black sphere with a luminous blue→violet rim,
// a soft outer bloom and faint concentric rings (like the reference UI).

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uIntensity;  // rim glow strength (state/amplitude driven)
  uniform vec3 uColorTop;    // top rim color (blue)
  uniform vec3 uColorBottom; // bottom rim color (violet/pink)
  uniform vec3 uCore;        // dark core color
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    // directional rim: blue toward top-left, violet/pink toward bottom
    float dir = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 rim = mix(uColorBottom, uColorTop, dir);

    // faint inner sheen on the upper-left to give volume
    float sheen = pow(clamp(dot(N, normalize(vec3(-0.5, 0.6, 0.6))), 0.0, 1.0), 4.0);

    vec3 color = uCore;
    color += rim * fresnel * (1.4 + uIntensity);
    color += uColorTop * sheen * 0.25;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Core({ state, amplitude }: { state: OrbState; amplitude: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const intensityRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
      uColorTop: { value: new THREE.Color("#7dd3fc") },
      uColorBottom: { value: new THREE.Color("#a855f7") },
      uCore: { value: new THREE.Color("#0a0a14") },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (!mat.current || !mesh.current) return;

    const base =
      state === "speaking"
        ? 0.4 + amplitude * 1.2
        : state === "listening"
          ? 0.35
          : state === "thinking"
            ? 0.3
            : 0.15;
    intensityRef.current += (base - intensityRef.current) * Math.min(1, delta * 6);
    mat.current.uniforms.uIntensity.value = intensityRef.current;

    const t = performance.now() / 1000;
    const breathe = 1 + Math.sin(t * 1.2) * 0.02;
    const speak = state === "speaking" ? 1 + amplitude * 0.12 : 1;
    const target = breathe * speak;
    const cur = mesh.current.scale.x;
    mesh.current.scale.setScalar(cur + (target - cur) * Math.min(1, delta * 6));
    mesh.current.rotation.y += delta * 0.05;
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function Scene({ state, amplitude }: { state: OrbState; amplitude: number }) {
  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
      <Core state={state} amplitude={amplitude} />
    </Float>
  );
}

export function Orb({
  state = "idle",
  amplitude = 0,
  className,
}: {
  state?: OrbState;
  amplitude?: number;
  className?: string;
}) {
  const ringActive = state !== "idle";
  return (
    <div className={className} style={{ position: "relative" }}>
      {/* soft outer bloom */}
      <motion.div
        aria-hidden
        animate={
          state === "idle"
            ? { opacity: [0.45, 0.75, 0.45], scale: [0.96, 1.04, 0.96] }
            : state === "thinking"
              ? { opacity: [0.55, 0.9, 0.55], scale: [1, 1.08, 1], rotate: [0, 360] }
              : state === "speaking"
                ? { opacity: [0.5, 0.85, 0.5], scale: [0.98, 1.1, 0.98] }
                : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.12, 1] }
        }
        transition={{
          duration:
            state === "idle" ? 5.5 : state === "thinking" ? 4 : state === "speaking" ? 1.8 : 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: "8%",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.35), rgba(125,211,252,0.18) 45%, transparent 70%)",
          filter: "blur(18px)",
          pointerEvents: "none",
        }}
      />
      {/* faint concentric rings — perfectly centered on the orb */}
      {ringActive &&
        [0.7, 0.9, 1.12].map((s, i) => (
          <motion.div
            key={i}
            aria-hidden
            initial={{ opacity: 0.25, scale: s }}
            animate={
              state === "listening"
                ? { opacity: [0.35, 0.08, 0.35], scale: [s, s * 1.12, s] }
                : state === "thinking"
                  ? { opacity: [0.18, 0.34, 0.18], rotate: [0, 360], scale: s }
                  : state === "speaking"
                    ? { opacity: [0.32, 0.05, 0.32], scale: [s, s * 1.18, s] }
                    : { opacity: 0.2, scale: s }
            }
            transition={
              state === "listening"
                ? { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }
                : state === "thinking"
                  ? { duration: 5, repeat: Infinity, ease: "linear", delay: i * 0.2 }
                  : state === "speaking"
                    ? { duration: 1.5, repeat: Infinity, ease: "easeOut", delay: i * 0.18 }
                : { duration: 0.5 }
            }
            style={{
              position: "absolute",
              inset: 0,
              margin: "auto",
              width: "100%",
              height: "100%",
              borderRadius: "9999px",
              border: "1px solid rgba(168,85,247,0.22)",
              pointerEvents: "none",
            }}
          />
        ))}
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "relative" }}
      >
        <Suspense fallback={null}>
          <Scene state={state} amplitude={amplitude} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Orb;
