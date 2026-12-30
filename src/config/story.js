/** Contenido de la historia. `frame` es el punto de la secuencia donde termina cada paso. */
export const MARCA = 'Creme';
export const FRAME_COUNT = 375;
export const getFramePath = (i) =>
  `/vaso/frame_${String(i + 1).padStart(4, '0')}.webp`;

export const PASOS = [
  { id: 'portada', nombre: 'Inicio', titulo: 'Creme', frase: 'Frutillas, crema y galletas en un solo vaso.', frame: 0, fondo: '#c8102e', tinta: '#fff1dc' },
  { id: 'frutillas', nombre: 'Frutillas', titulo: 'Frutillas', frase: 'Cortadas en el momento, frescas, en el aire.', frame: 110, fondo: '#ffc2cc', tinta: '#8d0a20' },
  { id: 'crema', nombre: 'Crema', titulo: 'Crema', frase: 'Cae lenta y abraza cada frutilla. Capa por capa.', frame: 232, fondo: '#fff1dc', tinta: '#c8102e' },
  { id: 'galletas', nombre: 'Galletas', titulo: 'Galletas', frase: 'De chocolate. El crujido llega al final.', frame: 305, fondo: '#ffd23f', tinta: '#3a140c' },
  { id: 'listo', nombre: 'Listo', titulo: 'Tu Creme', frase: 'Se arma frente a vos.', frame: FRAME_COUNT - 1, fondo: '#3a140c', tinta: '#fff1dc' },
];
