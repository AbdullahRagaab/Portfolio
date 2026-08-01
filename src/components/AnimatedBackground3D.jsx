import { memo, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useMediaQuery } from '../hooks/useMediaQuery';

function ParticleField({ count, mouse, reducedMotion }) {
  const meshRef = useRef();
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.x = t * 0.08 + mouse.y * 0.15;
    meshRef.current.rotation.y = t * 0.12 + mouse.x * 0.15;
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingShapes({ mouse, reducedMotion }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.x = t * 0.05 + mouse.y * 0.1;
    groupRef.current.rotation.y = t * 0.08 + mouse.x * 0.1;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-3, 2, -4]}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.25} />
      </mesh>
      <mesh position={[4, -1, -6]} rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.2} />
      </mesh>
      <mesh position={[0, -3, -5]}>
        <torusGeometry args={[1, 0.3, 8, 24]} />
        <meshBasicMaterial color="#6366f1" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh position={[-4, -2, -7]}>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function Scene({ mouse, particleCount, reducedMotion }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <ParticleField count={particleCount} mouse={mouse} reducedMotion={reducedMotion} />
      {!reducedMotion && <FloatingShapes mouse={mouse} reducedMotion={reducedMotion} />}
    </>
  );
}

const AnimatedBackground3D = memo(function AnimatedBackground3D({ mouse, intensity = 'full' }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (reducedMotion) {
    return (
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
      </div>
    );
  }

  const particleCount = isMobile ? 80 : intensity === 'full' ? 350 : 150;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-20" />
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={isMobile ? 1 : Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Scene mouse={mouse} particleCount={particleCount} reducedMotion={reducedMotion} />
      </Canvas>
      <div className="absolute inset-0 bg-surface/60 dark:bg-surface-dark/70 backdrop-blur-[1px]" />
    </div>
  );
});

export default AnimatedBackground3D;
