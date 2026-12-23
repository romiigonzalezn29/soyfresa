import { useEffect, useRef, useState } from 'react';
import { FRAME_COUNT, getFramePath } from '../config/story';

const PASO = 6; // primero 1 de cada 6 frames, después el resto
const EN_PARALELO = 8;

/**
 * Carga progresiva: la experiencia arranca con una versión liviana de la
 * secuencia y los frames intermedios llegan en segundo plano.
 */
export default function useFrameSequence() {
  const framesRef = useRef(new Array(FRAME_COUNT));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelado = false;
    const indices = [...Array(FRAME_COUNT).keys()];
    const esClave = (i) => i % PASO === 0 || i === FRAME_COUNT - 1;
    const claves = indices.filter(esClave);
    const cola = [...claves, ...indices.filter((i) => !esClave(i))];
    let siguiente = 0;
    let listas = 0;

    const cargar = () => {
      if (cancelado || siguiente >= cola.length) return;
      const i = cola[siguiente++];
      const img = new Image();
      const terminar = () => {
        if (cancelado) return;
        if (esClave(i)) {
          listas += 1;
          setProgress(Math.round((listas / claves.length) * 100));
        }
        cargar();
      };
      img.onload = () => {
        framesRef.current[i] = img;
        terminar();
      };
      img.onerror = terminar; // un frame faltante no frena la carga
      img.src = getFramePath(i);
    };

    for (let n = 0; n < EN_PARALELO; n++) cargar();
    return () => {
      cancelado = true;
    };
  }, []);

  return { framesRef, progress, ready: progress === 100 };
}
