# Creme

> Frutillas, crema y galletas en un solo vaso. Una experiencia scrollytelling donde el postre se arma con el scroll.

**Creme** es una marca ficticia creada como proyecto de portfolio. La web combina una narrativa inmersiva (de la frutilla al producto terminado) con una tienda simulada que permite armar el pedido y agregarlo a un carrito, sin pagos ni datos personales.

![Vista escritorio](./creme-tienda-escritorio.png)
![Vista móvil](./creme-tienda-celular.png)

## Demo

- **Live:** https://soyfresa.vercel.app/
- **Repo:** https://github.com/romiigonzalezn29/soyfresa

## Stack

| Capa | Tecnología |
|---|---|
| Framework | React + Vite |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animación | GSAP (ScrollTrigger + SplitText) |
| Scroll suave | Lenis |
| Linting | Oxlint |
| Deploy | Vercel |

## Decisiones técnicas

- **Secuencia en canvas:** 375 frames verticales dibujados en modo `contain`, sin estirar. Se prioriza la fidelidad de la imagen sobre el llenado total del viewport.
- **Carga progresiva:** primero se carga 1 de cada 6 frames; el resto llega en segundo plano. La experiencia arranca rápido sin bloquear al usuario.
- **Portada en capas:** el título queda entre el fondo y un recorte de las frutillas, generando profundidad sin dependencias externas.
- **Una sola línea de tiempo:** las unidades son frames, así los textos quedan sincronizados con la animación del canvas.
- **Movimiento reducido:** se respeta `prefers-reduced-motion` para usuarios que prefieren evitar animaciones.
- **Contenido desacoplado:** los textos y tiempos de la historia se editan en `src/config/story.js`, sin tocar la lógica de animación.

## Correr el proyecto

```bash
npm install
npm run dev