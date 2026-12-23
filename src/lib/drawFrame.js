const FONDO = '16, 18, 13'; // igual a --color-escena
const FUNDIDO = 0.12; // porción de cada borde que se funde con el fondo

function fundirBorde(ctx, x0, y0, x1, y1, rect) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, `rgba(${FONDO}, 1)`);
  g.addColorStop(0.5, `rgba(${FONDO}, 0.45)`);
  g.addColorStop(1, `rgba(${FONDO}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(...rect);
}

/** Dibuja la imagen completa ("contain"): nunca se estira ni se recorta. */
export function drawFrame(ctx, img, cw, ch) {
  const escala = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * escala;
  const h = img.naturalHeight * escala;
  const x = (cw - w) / 2;
  const y = (ch - h) / 2;
  const fx = w * FUNDIDO;
  const fy = h * FUNDIDO;

  ctx.fillStyle = `rgb(${FONDO})`;
  ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(img, x, y, w, h);

  fundirBorde(ctx, x, 0, x + fx, 0, [x - 1, y, fx + 1, h]);
  fundirBorde(ctx, x + w, 0, x + w - fx, 0, [x + w - fx, y, fx + 1, h]);
  fundirBorde(ctx, 0, y, 0, y + fy, [x, y - 1, w, fy + 1]);
  fundirBorde(ctx, 0, y + h, 0, y + h - fy, [x, y + h - fy, w, fy + 1]);
}
