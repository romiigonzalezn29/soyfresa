# Creme

Experiencia scrollytelling: un postre de frutillas, crema y galletas que se arma con el scroll.
Marca ficticia, creada como proyecto de portfolio.

Incluye una tienda simulada con armado del pedido y carrito (sin pagos ni datos personales).

## Stack
React, Vite, Tailwind CSS v4, GSAP (ScrollTrigger y SplitText) y Lenis.

## Decisiones técnicas
- **Secuencia en canvas:** 375 frames verticales dibujados en modo "contain", sin estirar.
- **Carga progresiva:** primero 1 de cada 6 frames; el resto llega en segundo plano.
- **Portada en capas:** el título queda entre el fondo y un recorte de las frutillas.
- **Una sola línea de tiempo:** las unidades son frames, así los textos quedan sincronizados.
- **Movimiento reducido:** se respeta `prefers-reduced-motion`.

## Correr el proyecto
```bash
npm install
npm run dev
```
El contenido y los tiempos se editan en `src/config/story.js`.
