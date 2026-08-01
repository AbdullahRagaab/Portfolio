import { useState, useEffect, useCallback } from 'react';
import { throttle } from '../utils/throttle';

export function useThrottledMouse(delay = 32) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMove = useCallback(
    throttle((e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    }, delay),
    [delay]
  );

  useEffect(() => {
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [handleMove]);

  return mouse;
}
