'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ShaderMesh({ variant = 'hero' }: { variant?: 'hero' | 'cta' }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float u_time;
    uniform vec3 u_color1;
    uniform vec3 u_color2;
    uniform vec3 u_color3;
    varying vec2 vUv;

    // Noise function
    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }

    float noise(vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);
      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }

    void main() {
      vec2 st = vUv * 3.0;
      vec2 pos = st + vec2(u_time * 0.1);

      float n = noise(pos);
      float n2 = noise(pos * 2.0 + u_time * 0.15);
      float n3 = noise(pos * 0.5 - u_time * 0.05);

      float pattern = n * 0.5 + n2 * 0.3 + n3 * 0.2;

      vec3 color = mix(u_color1, u_color2, pattern);
      color = mix(color, u_color3, sin(pattern * 3.14159 + u_time) * 0.5 + 0.5);

      // Add some glow
      float glow = smoothstep(0.0, 1.0, pattern);
      color += glow * 0.2;

      gl_FragColor = vec4(color, 0.6);
    }
  `;

  const uniforms = useMemo(() => {
    if (variant === 'hero') {
      return {
        u_time: { value: 0 },
        u_color1: { value: new THREE.Color('#06b6d4') }, // cyan
        u_color2: { value: new THREE.Color('#a855f7') }, // purple
        u_color3: { value: new THREE.Color('#ec4899') }, // pink
      };
    } else {
      return {
        u_time: { value: 0 },
        u_color1: { value: new THREE.Color('#8b5cf6') }, // violet
        u_color2: { value: new THREE.Color('#06b6d4') }, // cyan
        u_color3: { value: new THREE.Color('#10b981') }, // emerald
      };
    }
  }, [variant]);

  useFrame((state) => {
    if (meshRef.current) {
      timeRef.current += 0.01;
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.u_time.value = timeRef.current;
    }
  });

  return (
    <mesh ref={meshRef} scale={[2, 2, 1]}>
      <planeGeometry args={[10, 10, 32, 32]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

export default function ShaderBackground({ variant = 'hero', className = '' }: { variant?: 'hero' | 'cta', className?: string }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <ShaderMesh variant={variant} />
      </Canvas>
      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />
    </div>
  );
}
