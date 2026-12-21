import { useEffect, useRef, useState } from 'react';

export const FRAME_COUNT = 270;

export function getFramePath(i) {
  return `/frames/frame_${String(i + 1).padStart(4, '0')}.webp`;
}

/**
 * Precarga todos los frames y devuelve:
 * - images: array de HTMLImageElement listas para dibujar
 * - progress: 0..100
 * - loaded: boolean
 */
export default function useFramePreloader() {
  const imagesRef = useRef([]);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs = new Array(FRAME_COUNT);

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFramePath(i);
      img.onload = () => {
        if (cancelled) return;
        loadedCount++;
        setProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = imgs;
          setLoaded(true);
        }
      };
      img.onerror = () => {
        // Evita que se cuelgue si falta un frame
        if (cancelled) return;
        loadedCount++;
        setProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = imgs;
          setLoaded(true);
        }
      };
      imgs[i] = img;
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return { images: imagesRef.current, progress, loaded };
}