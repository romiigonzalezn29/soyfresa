<div align="center">

# 🍓 Creme

**Un postre que se arma frente a vos.**

Landing interactiva para una marca de postres: cada scroll suma un ingrediente,<br>
desde las frutillas en el aire hasta el vaso terminado, listo para pedir.

### [▶ Ver la demo en vivo](https://soyfresa.vercel.app/)

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite_8-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0ae448?style=flat-square&logo=greensock&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas_2D-c8102e?style=flat-square&logo=html5&logoColor=white)

![Recorrido por la experiencia de Creme](docs/preview.gif)

</div>

> Creme es una marca ficticia creada como proyecto de portfolio. La tienda es una simulación: no se cobra ni se envía nada.

---

## ✨ La experiencia

El producto es el protagonista. En lugar de mostrar una foto, la web **cuenta cómo se hace**.

| | |
| --- | --- |
| 🎬 **Historia paso a paso** | Cada gesto reproduce la animación completa hasta el siguiente ingrediente, sin quedar a medias. |
| 🎨 **Un color por momento** | El fondo y la tipografía cambian junto con la receta. |
| 🔍 **Qué hay adentro** | El vaso explicado capa por capa. |
| 🛒 **Armá el tuyo** | Tamaño, extras y cantidad con precio en tiempo real, más un carrito que se conserva. |
| 📱 **Pensada para cada pantalla** | Composiciones distintas en celular y escritorio. |

### Escritorio

![Cuatro pasos de la experiencia en escritorio](docs/escritorio.webp)

### Celular

![Cuatro pasos de la experiencia en celular](docs/celular.webp)

---

## 💼 ¿Querés algo así para tu marca?

Este proyecto muestra cómo una web puede presentar un producto de forma memorable y llevar a la persona hasta el pedido. El mismo enfoque sirve para gastronomía, cosmética, bebidas o cualquier producto que merezca verse de cerca.

---

## 🛠️ Detrás de escena

### Desafíos y soluciones

| Desafío | Solución |
| --- | --- |
| Que las transiciones no queden congeladas a mitad de camino | El scroll no controla frame por frame: GSAP Observer detecta el gesto y la secuencia se reproduce por tiempo hasta el paso siguiente. |
| Mostrar el producto sobre fondos de color | 375 frames con transparencia, dibujados en canvas en modo `contain`, sin deformar la imagen. |
| No hacer esperar por cientos de imágenes | Carga progresiva: primero 1 de cada 6 frames y el resto en segundo plano. |
| Capturar el scroll sin encerrar a nadie | Los gestos se interceptan solo en la animación; después la página se navega normalmente. |
| Accesibilidad | Navegación con teclado, botones por paso, soporte de `prefers-reduced-motion` y carrito sobre `<dialog>` nativo. |

### Arquitectura

```text
public/vaso/     secuencia de 375 frames transparentes
src/
├── components/  Header, Experience, Adentro, Pedido, Carrito, Pie, Preloader
├── config/      pasos de la historia y catálogo
├── hooks/       useFrameSequence, useSteps, useCart
└── lib/         dibujo en canvas
```

El contenido está separado de la lógica: los pasos se editan en [`src/config/story.js`](src/config/story.js) y los precios en [`src/config/tienda.js`](src/config/tienda.js).

---

## 🚀 Correr el proyecto

Requiere Node 20.19+ o 22.12+.

```bash
git clone https://github.com/romiigonzalezn29/soyfresa.git
cd soyfresa
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Prueba local de la compilación |
| `npm run lint` | Análisis del código con Oxlint |

---

<div align="center">

Diseñado y desarrollado por **[romiigonzalezn29](https://github.com/romiigonzalezn29)**

</div>
