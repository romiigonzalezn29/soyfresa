import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { FRAME_COUNT } from '../hooks/useFramePreloader';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollCanvas({ images }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);
  const text4Ref = useRef(null);

  useEffect(() => {
    if (!images || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let lenis;

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (index) => {
      const img = images[Math.max(0, Math.min(FRAME_COUNT - 1, index))];
      if (!img || !img.complete) return;

      const cw = window.innerWidth;
      const ch = window.innerHeight;

      
      const imgRatio = img.width / img.height;
      const canvasRatio = cw / ch;

      let drawWidth, drawHeight, offsetX, offsetY;
      if (canvasRatio > imgRatio) {
        drawWidth = cw;
        drawHeight = cw / imgRatio;
        offsetX = 0;
        offsetY = (ch - drawHeight) / 2;
      } else {
        drawHeight = ch;
        drawWidth = ch * imgRatio;
        offsetX = (cw - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    setupCanvas();
    renderFrame(0);

    // Lenis
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    const frameState = { frame: 0 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=4000',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    tl.to(frameState, {
      frame: FRAME_COUNT - 1,
      ease: 'none',
      onUpdate: () => renderFrame(Math.round(frameState.frame)),
    });

    // Animaciones de textos overlay
    const texts = [text1Ref, text2Ref, text3Ref, text4Ref];
    texts.forEach((ref, i) => {
      const el = ref.current;
      if (!el) return;
      const start = i / texts.length;
      const end = (i + 1) / texts.length;

      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top+=${start * 4000} top`,
            end: `top+=${end * 4000} top`,
            scrub: true,
          },
        }
      );
      gsap.to(el, {
        opacity: 0,
        y: -40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: `top+=${(end - 0.02) * 4000} top`,
          end: `top+=${end * 4000} top`,
          scrub: true,
        },
      });
    });

    const handleResize = () => {
      setupCanvas();
      renderFrame(Math.round(frameState.frame));
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [images]);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <canvas ref={canvasRef} className="canvas-fixed" />

      <div
        ref={text1Ref}
        className="overlay-text top-1/2 -translate-y-1/2 w-full px-6"
      >
        <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-3">01</p>
        <h3 className="font-serif text-4xl md:text-6xl">Selección natural</h3>
      </div>

      <div
        ref={text2Ref}
        className="overlay-text top-1/2 -translate-y-1/2 w-full px-6"
      >
        <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-3">02</p>
        <h3 className="font-serif text-4xl md:text-6xl">Mezcla artesanal</h3>
      </div>

      <div
        ref={text3Ref}
        className="overlay-text top-1/2 -translate-y-1/2 w-full px-6"
      >
        <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-3">03</p>
        <h3 className="font-serif text-4xl md:text-6xl">El toque crujiente</h3>
      </div>

      <div
        ref={text4Ref}
        className="overlay-text top-1/2 -translate-y-1/2 w-full px-6"
      >
        <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-3">04</p>
        <h3 className="font-serif text-4xl md:text-6xl">Casi listo</h3>
      </div>
    </section>
  );
}