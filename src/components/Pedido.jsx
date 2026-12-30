import { useState } from 'react';
import { EXTRAS, TAMANOS, pesos } from '../config/tienda';

export default function Pedido({ onAgregar }) {
  const [tamano, setTamano] = useState(TAMANOS[1]);
  const [extras, setExtras] = useState([]);
  const [cantidad, setCantidad] = useState(1);

  const elegidos = EXTRAS.filter((e) => extras.includes(e.id));
  const precio = tamano.precio + elegidos.reduce((n, e) => n + e.precio, 0);

  const alternar = (id) =>
    setExtras((actual) =>
      actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id]
    );

  const enviar = (e) => {
    e.preventDefault();
    onAgregar({
      id: [tamano.id, ...elegidos.map((x) => x.id)].join('-'),
      nombre: `Creme ${tamano.nombre.toLowerCase()}`,
      detalle: elegidos.map((x) => x.nombre).join(', '),
      precio,
      cantidad,
    });
    setCantidad(1);
  };

  return (
    <section id="pedir" className="franja-roja">
      <div className="seccion pedido">
      <img
        src="/vaso/frame_0375.webp"
        alt="Postre Creme con frutillas, crema y galletas de chocolate"
        width="720"
        height="1280"
        loading="lazy"
        className="pedido-foto"
      />
      <form onSubmit={enviar}>
        <h2>Armá tu Creme</h2>
        <p className="suave">Frutillas frescas, crema suave y galletas de chocolate.</p>

        <fieldset>
          <legend>Tamaño</legend>
          {TAMANOS.map((t) => (
            <label key={t.id} className="opcion">
              <input
                type="radio"
                name="tamano"
                checked={tamano.id === t.id}
                onChange={() => setTamano(t)}
              />
              <span>{t.nombre} <small>{t.detalle}</small></span>
              <strong>{pesos(t.precio)}</strong>
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Extras</legend>
          {EXTRAS.map((x) => (
            <label key={x.id} className="opcion">
              <input type="checkbox" checked={extras.includes(x.id)} onChange={() => alternar(x.id)} />
              <span>{x.nombre}</span>
              <strong>+ {pesos(x.precio)}</strong>
            </label>
          ))}
        </fieldset>

        <div className="pedido-fin">
          <div className="cantidad">
            <button type="button" aria-label="Quitar uno" onClick={() => setCantidad((n) => Math.max(1, n - 1))}>−</button>
            <output aria-label="Cantidad">{cantidad}</output>
            <button type="button" aria-label="Sumar uno" onClick={() => setCantidad((n) => Math.min(10, n + 1))}>+</button>
          </div>
          <button type="submit" className="boton boton-lleno">
            Agregar · {pesos(precio * cantidad)}
          </button>
        </div>
      </form>
      </div>
    </section>
  );
}
