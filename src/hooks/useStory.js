import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { CAPITULOS, FINAL, FRAME_COUNT, INTRO, TOTAL } from '../config/story';
import { drawFrame } from '../lib/drawFrame';

gsap.registerPlugin(ScrollTrigger, SplitText);

const DURACION_AUTO = 22; // segundos del recorrido automático

/** Scroll suave, dibujo del canvas y línea de tiempo de la historia. */
export default function useStory(rootRef, canvasRef, framesRef) {
  const lenisRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const estado = { frame: 0 };
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vertical = () => window.innerWidth / window.innerHeight < 1.25;

    // Si el frame todavía no llegó, usa el cargado más cercano
    const buscarFrame = (n) => {
      const frames = framesRef.current;
      for (let d = 0; d < FRAME_COUNT; d++) {
        const img = frames[n - d] || frames[n + d];
        if (img) return img;
      }
      return null;
    };

    const render = () => {
      const img = buscarFrame(Math.round(estado.frame));
      if (img) drawFrame(ctx, img, canvas.clientWidth, canvas.clientHeight);
    };

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingQuality = 'high';
      render();
    };
    const observer = new ResizeObserver(ajustar);
    observer.observe(canvas);
    ajustar();

    const lenis = new Lenis({ duration: 1.1, smoothWheel: !reducir, anchors: true });
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = lenis;

    const gsapCtx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * 7}`,
          scrub: 0.5,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      triggerRef.current = tl.scrollTrigger;

      // Portada: se va el título y recién después empieza la secuencia
      tl.to(q('.portada-titulo'), { autoAlpha: 0, scale: 1.25, duration: 30 }, 8)
        .to(q('.portada-texto'), { autoAlpha: 0, y: 30, duration: 20 }, 4)
        .set(q('.portada-recorte'), { autoAlpha: 0 }, INTRO - 1)
        .to(estado, { frame: FRAME_COUNT - 1, duration: FRAME_COUNT - 1, onUpdate: render }, INTRO)
        .fromTo(q('.progreso-relleno'), { scaleX: 0 }, { scaleX: 1, duration: TOTAL }, 0);

      CAPITULOS.forEach(({ id, desde, hasta, luz }) => {
        const el = q(`[data-capitulo="${id}"]`)[0];
        const { chars } = SplitText.create(el.querySelector('h2'), { type: 'chars' });
        const inicio = INTRO + desde;
        const fin = INTRO + hasta;

        tl.to(q('.luz'), { '--luz': luz, duration: 20 }, inicio - 10)
          .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 8 }, inicio)
          .from(chars, {
            yPercent: reducir ? 0 : -110,
            rotate: reducir ? 0 : -12,
            opacity: 0,
            duration: 18,
            stagger: 2,
            ease: 'back.out(1.6)',
          }, inicio)
          .to(el, { autoAlpha: 0, y: -40, duration: 12 }, fin - 12);
      });

      // Cierre: en pantallas verticales el vaso sube para dejar lugar al texto
      const cierre = INTRO + FINAL.desde;
      tl.to(q('.luz'), { '--luz': '#e63946', duration: 30 }, cierre)
        .to(canvas, {
          scale: () => (vertical() ? 0.76 : 1),
          transformOrigin: '50% 40%',
          duration: 45,
          ease: 'power2.inOut',
        }, cierre)
        .fromTo(
          q('.final-item'),
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 25, stagger: 6, ease: 'power2.out' },
          cierre + 15
        );
    }, root);

    return () => {
      observer.disconnect();
      gsapCtx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [rootRef, canvasRef, framesRef]);

  const irA = useCallback((unidad, duration = 1.6) => {
    const st = triggerRef.current;
    if (!st || !lenisRef.current) return;
    const destino = st.start + (unidad / TOTAL) * (st.end - st.start);
    lenisRef.current.scrollTo(destino, { duration });
  }, []);

  // Recorrido automático: ideal para grabar la pantalla
  const reproducir = useCallback(() => {
    const st = triggerRef.current;
    const lenis = lenisRef.current;
    if (!st || !lenis) return;
    lenis.scrollTo(st.start, { immediate: true });
    lenis.scrollTo(st.end, { duration: DURACION_AUTO, easing: (t) => t });
  }, []);

  return { irA, reproducir };
}
