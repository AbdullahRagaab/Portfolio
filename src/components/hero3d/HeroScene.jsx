import { Suspense, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import RoomScene from './RoomScene';
import HeroStatic from './HeroStatic';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const FALLBACK_FPS = 24;

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

// Runs for a few seconds after the first frame and reports a frame rate the
// hero can act on, so a weak device drops to the static hero instead of a
// stuttering scene.
function PerfProbe({ onLowFps, windowMs = 3500 }) {
  const frames = useRef(0);
  const elapsed = useRef(0);
  const done = useRef(false);

  useFrame((_, delta) => {
    if (done.current) return;
    frames.current += 1;
    elapsed.current += delta;
    if (elapsed.current >= windowMs / 1000) {
      done.current = true;
      const fps = frames.current / elapsed.current;
      if (fps < FALLBACK_FPS) onLowFps(fps);
    }
  });

  return null;
}

function usePointerRef(enabled) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return undefined;
    const handleMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [enabled]);

  return pointer;
}

function useScrollProgressRef(enabled) {
  const progress = useRef(0);

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight || 1;
      progress.current = Math.min(Math.max(window.scrollY / height, 0), 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return progress;
}

const HeroScene = memo(function HeroScene({ darkMode, variant = 'desktop' }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isNarrow = useMediaQuery('(max-width: 1023px)');
  const [webgl, setWebgl] = useState(true);
  const [visible, setVisible] = useState(true);
  const [staticHero, setStaticHero] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? true),
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const quality = useMemo(() => {
    if (variant === 'mobile' || isNarrow) return 'low';
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    return cores <= 4 || memory <= 4 ? 'low' : 'high';
  }, [variant, isNarrow]);

  const animate = !reducedMotion;
  const progress = useScrollProgressRef(animate);
  const pointer = usePointerRef(animate && quality === 'high');
  const handleLowFps = useCallback(() => setStaticHero(true), []);

  if (!webgl || staticHero) {
    return <HeroStatic darkMode={darkMode} variant={variant} />;
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, quality === 'high' ? 1.75 : 1.4]}
        gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 1.5, 7], fov: 36, near: 0.1, far: 60 }}
        frameloop={visible ? (animate ? 'always' : 'demand') : 'never'}
        flat
        style={{ pointerEvents: 'none' }}
      >
        <Suspense fallback={null}>
          <RoomScene
            darkMode={darkMode}
            quality={quality}
            progress={progress}
            pointer={pointer}
            animate={animate}
          />
        </Suspense>
        {animate && <PerfProbe onLowFps={handleLowFps} />}
      </Canvas>
    </div>
  );
});

export default HeroScene;
