/** Catálogo de la tienda. Precios de ejemplo en pesos argentinos. */
export const TAMANOS = [
  { id: 'chico', nombre: 'Chico', detalle: '250 ml', precio: 4500 },
  { id: 'mediano', nombre: 'Mediano', detalle: '350 ml', precio: 5900 },
  { id: 'grande', nombre: 'Grande', detalle: '500 ml', precio: 7400 },
];

export const EXTRAS = [
  { id: 'frutillas', nombre: 'Más frutillas', precio: 900 },
  { id: 'galletas', nombre: 'Más galletas', precio: 700 },
  { id: 'salsa', nombre: 'Salsa de chocolate', precio: 600 },
];

export const PREGUNTAS = [
  ['¿Cuándo se prepara?', 'En el momento del pedido, para que la galleta llegue crocante.'],
  ['¿Cuánto dura?', 'Recomendamos comerlo en el día y mantenerlo en frío.'],
  ['¿Tiene alérgenos?', 'Contiene lácteos y gluten. Puede contener huevo y frutos secos.'],
];

export const pesos = (n) =>
  n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
