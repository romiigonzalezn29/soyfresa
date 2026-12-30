import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { FRAME_COUNT, PASOS } from '../config/story';
import { drawFrame } from '../lib/drawFrame';

gsap.registerPlugin(Observer);

const FRAMES_POR_SEGUNDO = 90;
const SILENCIO = 200; // ms sin eventos para contar un gesto nuevo (inercia del trackpad)

/**
 * Un gesto = un paso completo. La secuencia se reproduce como un video hasta
 * el frame del paso, así nunca queda a medias.
 */
export default function useSteps(stageRef, canvasRef, framesRef) {
  const [paso, setPaso] = useState(0);
  const pasoRef = useRef(0);
  const estado = useRef({ frame: 0 });
  const animando = useRef(false);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const n = Math.round(estado.current.frame);
    const frames = framesRef.current;
    let img = null;
    // si el frame todavía no llegó, usa el cargado más cercano
    for (let d = 0; d < FRAME_COUNT && !img; d++) img = frames[n - d] || frames[n + d];
    if (img) drawFrame(canvas.getContext('2d'), img, canvas.width, canvas.height);
  }, [canvasRef, framesRef]);

  const irA = useCallback(
    (destino) => {
      if (destino === pasoRef.current || !PASOS[destino]) return;
      const distancia = Math.abs(PASOS[destino].frame - estado.current.frame);
      const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pasoRef.current = destino;
      animando.current = true;
      setPaso(destino);
      gsap.to(estado.current, {
        frame: PASOS[destino].frame,
        duration: reducir ? 0 : gsap.utils.clamp(0.8, 2, distancia / FRAMES_POR_SEGUNDO),
        ease: 'power1.inOut',
        overwrite: true,
        onUpdate: render,
        onComplete: () => {
          animando.current = false;
          render();
        },
      });
    },
    [render]
  );

  // Tamaño del canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      render();
    };
    const observer = new ResizeObserver(ajustar);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [canvasRef, render]);

  // Gestos: activos solo mientras la escena ocupa la pantalla
  useEffect(() => {
    const stage = stageRef.current;
    const ultimo = PASOS.length - 1;
    let ultimoEvento = 0;
    let gestoLibre = true;
    let scrollPrevio = window.scrollY;

    const salir = () => {
      observador.disable();
      stage.classList.remove('escena-activa');
      document.getElementById('adentro')?.scrollIntoView({ behavior: 'smooth' });
    };
    const avanzar = (dir) => {
      if (animando.current || !gestoLibre) return;
      gestoLibre = false;
      if (dir > 0 && pasoRef.current === ultimo) salir();
      else irA(pasoRef.current + dir);
    };

    const observador = Observer.create({
      target: stage,
      type: 'wheel,touch',
      wheelSpeed: -1,
      tolerance: 12,
      preventDefault: true,
      onUp: () => avanzar(1),
      onDown: () => avanzar(-1),
      onStop: () => (gestoLibre = true),
      onStopDelay: SILENCIO / 1000,
      onPress: () => (gestoLibre = true),
      onChange: () => {
        const ahora = performance.now();
        if (ahora - ultimoEvento > SILENCIO) gestoLibre = true;
        ultimoEvento = ahora;
      },
    });

    const activar = (activa) => {
      if (activa) observador.enable();
      else observador.disable();
      stage.classList.toggle('escena-activa', activa);
    };
    activar(window.scrollY < 2);

    const alScrollear = () => {
      const y = window.scrollY;
      const sube = y < scrollPrevio;
      scrollPrevio = y;
      if (y < 2) activar(true);
      else if (sube && y < window.innerHeight * 0.5) window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (!sube) activar(false);
    };

    const alTeclear = (e) => {
      if (window.scrollY > 2 || e.target.closest('button, a, input, summary, dialog')) return;
      const dir = ['ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      gestoLibre = true;
      avanzar(dir);
    };

    window.addEventListener('scroll', alScrollear, { passive: true });
    window.addEventListener('keydown', alTeclear);
    return () => {
      observador.kill();
      window.removeEventListener('scroll', alScrollear);
      window.removeEventListener('keydown', alTeclear);
    };
  }, [stageRef, irA]);

  return { paso, irA };
}
