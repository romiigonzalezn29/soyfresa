/** Todo el contenido y los tiempos de la historia. Las unidades son frames. */
export const MARCA = 'Creme';
export const FRAME_COUNT = 375;
export const getFramePath = (i) =>
  `/frames/frame_${String(i + 1).padStart(4, '0')}.webp`;

export const INTRO = 40; // portada, antes de que la secuencia empiece a moverse
export const CIERRE = 70; // pausa sobre el postre terminado
export const TOTAL = INTRO + FRAME_COUNT - 1 + CIERRE;

// desde / hasta: número de frame en el que se ve cada momento
export const CAPITULOS = [
  { id: 'frutillas', titulo: 'Frutillas', frase: 'Cortadas, frescas, en el aire.', desde: 25, hasta: 140, luz: '#e63946' },
  { id: 'crema', titulo: 'Crema', frase: 'Cae lenta y las abraza.', desde: 155, hasta: 228, luz: '#f3dfb8' },
  { id: 'galletas', titulo: 'Galletas', frase: 'El crujido llega al final.', desde: 238, hasta: 308, luz: '#a8683a' },
];

export const FINAL = {
  desde: 320,
  frase: 'Se arma frente a vos.',
  ingredientes: ['Frutillas frescas', 'Crema suave', 'Galletas de chocolate', 'Borde de chocolate y granas'],
};
