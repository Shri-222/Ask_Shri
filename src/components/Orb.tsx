import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  uniform float uIntensity;
  uniform vec3 uColorTop;
  uniform vec3 uColorBottom;
  uniform vec3 uCore;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    float dir = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 rim = mix(uColorBottom, uColorTop, dir);
    float sheen = pow(clamp(dot(N, normalize(vec3(-0.5, 0.6, 0.6))), 0.0, 1.0), 4.0);

    vec3 color = uCore;
    color += rim * fresnel * (1.4 + uIntensity);
    color += uColorTop * sheen * 0.25;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Core({ state, amplitude }: { state: OrbState; amplitude: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const intensity = useRef(0);

  const uniforms = useMemo(
    () => ({
      uIntensity: { value: state === "idle" ? 0.15 : 0.3 },
      uColorTop: { value: new THREE.Color("#7dd3fc") },
      uColorBottom: { value: new THREE.Color("#a855f7") },
      uCore: { value: new THREE.Color("#0a0a14") },
    }),
    [state],
  );

  useFrame((_, delta) => {
    if (!material.current || !mesh.current || state === "idle") return;

    const targetIntensity =
      state === "speaking" ? 0.4 + amplitude * 1.2 : state === "listening" ? 0.35 : 0.3;

    intensity.current += (targetIntensity - intensity.current) * Math.min(1, delta * 6);
    material.current.uniforms.uIntensity.value = intensity.current;

    const targetScale = state === "speaking" ? 1 + amplitude * 0.1 : 1;
    const currentScale = mesh.current.scale.x;
    mesh.current.scale.setScalar(
      currentScale + (targetScale - currentScale) * Math.min(1, delta * 6),
    );
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1, 48, 48]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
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
  const reduceMotion = useReducedMotion();
  const active = state !== "idle";

  return (
    <div aria-hidden="true" className={className} style={{ position: "relative" }}>
      <motion.div
        animate={
          reduceMotion || !active
            ? { opacity: 0.58, scale: 1 }
            : state === "thinking"
              ? { opacity: [0.55, 0.85, 0.55], scale: [1, 1.06, 1] }
              : state === "speaking"
                ? { opacity: [0.5, 0.82, 0.5], scale: [0.98, 1.08, 0.98] }
                : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.08, 1] }
        }
        transition={
          reduceMotion || !active
            ? { duration: 0 }
            : { duration: state === "speaking" ? 1.8 : 2.6, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.35),rgba(125,211,252,0.18)_45%,transparent_70%)] blur-[18px]"
      />

      {active &&
        [0.72, 0.94, 1.14].map((scale, index) => (
          <motion.div
            key={scale}
            initial={{ opacity: 0.2, scale }}
            animate={
              reduceMotion
                ? { opacity: 0.16, scale }
                : { opacity: [0.28, 0.06, 0.28], scale: [scale, scale * 1.1, scale] }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: state === "speaking" ? 1.5 : 2.4,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }
            }
            className="pointer-events-none absolute inset-0 m-auto h-full w-full rounded-full border border-primary/20"
          />
        ))}

      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={active && !reduceMotion ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ position: "relative" }}
      >
        <Suspense fallback={null}>
          <Core state={state} amplitude={amplitude} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Orb;
