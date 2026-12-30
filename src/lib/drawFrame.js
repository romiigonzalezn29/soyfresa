/** Dibuja el frame transparente completo ("contain"), sin estirar. */
export function drawFrame(ctx, img, cw, ch) {
  const escala = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * escala;
  const h = img.naturalHeight * escala;
  const x = (cw - w) / 2;
  const y = (ch - h) / 2;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, x, y, w, h);

  // Desvanece los bordes para que las piezas no queden cortadas en línea recta
  ctx.globalCompositeOperation = 'destination-out';
  const borrar = (x0, y0, x1, y1) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, '#000');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);
  };
  borrar(x, 0, x + w * 0.07, 0);
  borrar(x + w, 0, x + w * 0.93, 0);
  borrar(0, y, 0, y + h * 0.1);
  ctx.globalCompositeOperation = 'source-over';
}
