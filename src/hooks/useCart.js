import { useEffect, useState } from 'react';

const CLAVE = 'creme-carrito';

const leer = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
};

/** Carrito que se conserva al recargar la página. */
export default function useCart() {
  const [items, setItems] = useState(leer);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {
      // sin almacenamiento disponible: el carrito vive solo en memoria
    }
  }, [items]);

  return {
    items,
    cantidad: items.reduce((n, i) => n + i.cantidad, 0),
    total: items.reduce((n, i) => n + i.precio * i.cantidad, 0),
    agregar: (nuevo) =>
      setItems((actual) =>
        actual.some((i) => i.id === nuevo.id)
          ? actual.map((i) =>
              i.id === nuevo.id ? { ...i, cantidad: i.cantidad + nuevo.cantidad } : i
            )
          : [...actual, nuevo]
      ),
    quitar: (id) => setItems((actual) => actual.filter((i) => i.id !== id)),
    vaciar: () => setItems([]),
  };
}
