import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const FONDO = '16, 18, 13'; // mismo tono que --color-escena en index.css
const DIFUMINADO = 0.1; // porción de cada borde del frame que se funde con el fondo
const SCROLL = 5000; // px de scroll para recorrer toda la secuencia

const PASOS = [
  'Selección natural',
  'Mezcla artesanal',
  'El toque crujiente',
  'Casi listo',
];

// Funde un borde de la imagen con el fondo, desde (x0,y0) hacia (x1,y1)
function fundirBorde(ctx, x0, y0, x1, y1, rect) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, `rgba(${FONDO}, 1)`);
  g.addColorStop(0.5, `rgba(${FONDO}, 0.5)`);
  g.addColorStop(1, `rgba(${FONDO}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(...rect);
}

export default function ScrollCanvas({ images }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const textRefs = useRef([]);

  useEffect(() => {
    if (!images?.length) return;

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const estado = { frame: 0 };

    const render = () => {
      const img = images[Math.round(estado.frame)];
      if (!img?.complete || !img.naturalWidth) return;

      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;

      // "contain": una sola escala para ancho y alto, sin estirar ni recortar
      const escala = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * escala;
      const h = img.naturalHeight * escala;
      const x = (cw - w) / 2;
      const y = (ch - h) / 2;

      ctx.fillStyle = `rgb(${FONDO})`;
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, x, y, w, h);

      const fx = w * DIFUMINADO;
      const fy = h * DIFUMINADO;
      fundirBorde(ctx, x, 0, x + fx, 0, [x - 1, y, fx + 1, h]);
      fundirBorde(ctx, x + w, 0, x + w - fx, 0, [x + w - fx, y, fx + 1, h]);
      fundirBorde(ctx, 0, y, 0, y + fy, [x, y - 1, w, fy + 1]);
      fundirBorde(ctx, 0, y + h, 0, y + h - fy, [x, y + h - fy, w, fy + 1]);
    };

    const ajustarCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingQuality = 'high';
      render();
    };

    const observer = new ResizeObserver(ajustarCanvas);
    observer.observe(canvas);
    ajustarCanvas();

    // Scroll suave (se desactiva si la persona pidió menos movimiento)
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reducir ? null : new Lenis({ duration: 1.2 });
    const raf = (time) => lenis.raf(time * 1000);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${SCROLL}`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
        },
      });

      // La secuencia dura tantas "unidades" como textos hay
      tl.to(
        estado,
        {
          frame: images.length - 1,
          duration: PASOS.length,
          ease: 'none',
          onUpdate: render,
        },
        0
      );

      textRefs.current.forEach((el, i) => {
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 0.25 },
          i + 0.05
        );
        // El último texto queda visible junto al postre terminado
        if (i < PASOS.length - 1) {
          tl.to(el, { autoAlpha: 0, y: -40, duration: 0.2 }, i + 0.8);
        }
      });
    }, section);

    return () => {
      observer.disconnect();
      gsapCtx.revert();
      if (lenis) {
        gsap.ticker.remove(raf);
        lenis.destroy();
      }
    };
  }, [images]);

  return (
    <section ref={sectionRef} className="escena">
      <canvas ref={canvasRef} className="escena-canvas" />

      {PASOS.map((titulo, i) => (
        <div key={titulo} className={`paso ${i % 2 ? 'paso-der' : 'paso-izq'}`}>
          <div ref={(el) => { textRefs.current[i] = el; }} className="paso-texto">
            <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-3">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="font-serif text-4xl md:text-5xl">{titulo}</h3>
          </div>
        </div>
      ))}
    </section>
  );
}