import { useEffect, useState } from 'preact/hooks';
import { SAMPLE_MS } from './constants';

// Frames the page really got per second, averaged over each sample; null until the first one ends.
export function useFps(): number | null {
  const [fps, setFps] = useState<number | null>(null);
  useEffect(() => {
    let frames = 0;
    let since = performance.now();
    const onFrame = (now: number) => {
      frames += 1;
      if (now - since >= SAMPLE_MS) {
        setFps(Math.round((frames * 1000) / (now - since)));
        frames = 0;
        since = now;
      }
      id = requestAnimationFrame(onFrame);
    };
    let id = requestAnimationFrame(onFrame);
    return () => cancelAnimationFrame(id);
  }, []);
  return fps;
}
