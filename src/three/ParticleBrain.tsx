import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { buildBrainCloud } from './brainGeometry';

/* ---------- Shaders ---------- */

const particleVert = /* glsl */ `
  attribute vec3 aBrain;
  attribute float aSeed;

  uniform float uTime;
  uniform float uMorph;
  uniform float uActivity;
  uniform float uPixelRatio;
  uniform float uSize;

  varying float vGlow;
  varying float vSeed;

  void main() {
    float m = smoothstep(0.0, 1.0, uMorph);
    // ease each particle slightly differently so the morph "flows" instead of snapping
    float local = smoothstep(0.0, 1.0, clamp((m - aSeed * 0.35) / 0.65, 0.0, 1.0));
    vec3 p = mix(position, aBrain, local);

    // gentle breathing
    float breathe = sin(uTime * 1.4 + aSeed * 6.2831) * 0.012;
    p += normalize(p) * breathe;

    // travelling neural waves (front->back and diagonal) that light up particles
    float w1 = sin(p.z * 4.0 - uTime * 2.2 + aSeed * 0.8);
    float w2 = sin((p.x + p.y) * 5.0 + uTime * 1.7);
    float wave = pow(max(w1, 0.0), 14.0) + 0.7 * pow(max(w2, 0.0), 18.0);
    // random firing neurons
    float fire = step(0.985, fract(sin(aSeed * 91.7 + floor(uTime * 2.0)) * 43758.5));
    float glow = clamp(wave * (0.35 + uActivity) + fire * uActivity * 1.5, 0.0, 1.6);
    vGlow = glow;
    vSeed = aSeed;

    // firing particles float slightly outward
    p += normalize(p) * glow * 0.03 * uActivity;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.8 + aSeed * 0.5) * (1.0 + glow * 0.9);
    gl_PointSize = size * uPixelRatio * (3.2 / -mv.z);
  }
`;

const particleFrag = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;
  uniform float uOpacity;

  varying float vGlow;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.05, d);
    float halo = smoothstep(0.5, 0.0, d) * 0.35;
    vec3 base = mix(uColorA, uColorB, smoothstep(0.2, 0.9, vSeed));
    vec3 col = mix(base, uColorHot, clamp(vGlow, 0.0, 1.0));
    float alpha = (core + halo) * (0.55 + vGlow * 0.6) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const lineVert = /* glsl */ `
  attribute vec3 aBrain;
  attribute float aSeed;

  uniform float uTime;
  uniform float uMorph;
  uniform float uActivity;

  varying float vPulse;

  void main() {
    float m = smoothstep(0.0, 1.0, uMorph);
    vec3 p = mix(position, aBrain, m);
    // links only become visible once the brain has formed
    float visible = smoothstep(0.55, 1.0, m);
    float pulse = pow(max(sin(uTime * 2.6 + aSeed * 6.2831), 0.0), 6.0);
    vPulse = visible * (0.12 + pulse * (0.3 + uActivity * 0.9));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const lineFrag = /* glsl */ `
  uniform vec3 uColor;
  varying float vPulse;
  void main() {
    gl_FragColor = vec4(uColor, vPulse);
  }
`;

/* ---------- Scene ---------- */

type Uniforms = Record<string, THREE.IUniform>;

type CloudProps = {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
};

function Cloud({ pointer }: CloudProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cloud = useMemo(() => buildBrainCloud(), []);

  const pointsGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(cloud.sphere, 3));
    g.setAttribute('aBrain', new THREE.BufferAttribute(cloud.brain, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(cloud.seeds, 1));
    return g;
  }, [cloud]);

  const linesGeom = useMemo(() => {
    const n = cloud.links.length;
    const pos = new Float32Array(n * 3);
    const brain = new Float32Array(n * 3);
    const seed = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const idx = cloud.links[i];
      pos.set(cloud.sphere.subarray(idx * 3, idx * 3 + 3), i * 3);
      brain.set(cloud.brain.subarray(idx * 3, idx * 3 + 3), i * 3);
      // both ends of a segment share the same seed so they pulse together
      seed[i] = cloud.seeds[cloud.links[i - (i % 2)]];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aBrain', new THREE.BufferAttribute(brain, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return g;
  }, [cloud]);

  // R3F copies the `uniforms` prop into the material, so animated values are
  // written through material refs rather than by mutating these objects.
  const pointsMat = useRef<THREE.ShaderMaterial>(null);
  const linesMat = useRef<THREE.ShaderMaterial>(null);

  const pointUniforms = useMemo<Uniforms>(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uActivity: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uSize: { value: 2.4 },
      uOpacity: { value: 1 },
      uColorA: { value: new THREE.Color('#2f74c0') },
      uColorB: { value: new THREE.Color('#4fd1ff') },
      uColorHot: { value: new THREE.Color('#e6f8ff') },
    }),
    [],
  );

  const lineUniforms = useMemo<Uniforms>(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uActivity: { value: 0 },
      uColor: { value: new THREE.Color('#8ae4ff') },
    }),
    [],
  );

  useEffect(() => {
    return () => {
      pointsGeom.dispose();
      linesGeom.dispose();
    };
  }, [pointsGeom, linesGeom]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Cycle: sphere (hold) -> morph -> brain (hold, high activity) -> morph back
    const cycle = 16;
    const c = (t + 1.5) % cycle;
    let morph: number;
    if (c < 3) morph = 0;
    else if (c < 6) morph = (c - 3) / 3;
    else if (c < 13) morph = 1;
    else morph = 1 - (c - 13) / 3;
    morph = morph * morph * (3 - 2 * morph);
    // activity ramps up while the brain is formed
    const activity = morph * (0.55 + 0.45 * Math.sin(t * 0.9));

    for (const mat of [pointsMat.current, linesMat.current]) {
      if (!mat) continue;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMorph.value = morph;
      mat.uniforms.uActivity.value = activity;
    }

    const g = groupRef.current;
    if (g) {
      g.rotation.y = t * 0.16 + pointer.current.x * 0.35;
      g.rotation.x = -0.15 + pointer.current.y * 0.22 + Math.sin(t * 0.4) * 0.04;
      const s = 1 + morph * 0.06;
      g.scale.setScalar(s);
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={pointsGeom}>
        <shaderMaterial
          ref={pointsMat}
          vertexShader={particleVert}
          fragmentShader={particleFrag}
          uniforms={pointUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments geometry={linesGeom}>
        <shaderMaterial
          ref={linesMat}
          vertexShader={lineVert}
          fragmentShader={lineFrag}
          uniforms={lineUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/* ---------- Public component ---------- */

type Props = {
  className?: string;
};

export default function ParticleBrain({ className }: Props) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.current.x += (nx - pointer.current.x) * 0.2;
      pointer.current.y += (ny - pointer.current.y) * 0.2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 3.9], fov: 36 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Cloud pointer={pointer} />
      </Canvas>
    </div>
  );
}
