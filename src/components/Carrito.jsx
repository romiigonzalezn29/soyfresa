import { useEffect, useRef, useState } from 'react';
import { pesos } from '../config/tienda';

/** <dialog> nativo: maneja el foco y la tecla Escape sin librerías. */
export default function Carrito({ abierto, onCerrar, carrito }) {
  const ref = useRef(null);
  const [confirmado, setConfirmado] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  const cerrar = () => {
    setConfirmado(false);
    onCerrar();
  };

  const confirmar = () => {
    carrito.vaciar();
    setConfirmado(true);
  };

  return (
    <dialog ref={ref} className="carrito" onClose={cerrar} aria-labelledby="carrito-titulo" data-lenis-prevent>
      <div className="carrito-cabecera">
        <h2 id="carrito-titulo">Tu pedido</h2>
        <button type="button" aria-label="Cerrar" onClick={cerrar}>✕</button>
      </div>

      {confirmado ? (
        <p role="status">
          ¡Listo! Este fue un pedido de demostración: no se cobra ni se envía nada.
        </p>
      ) : carrito.items.length === 0 ? (
        <p className="suave">Todavía no agregaste nada.</p>
      ) : (
        <>
          <ul>
            {carrito.items.map((i) => (
              <li key={i.id}>
                <div>
                  <p>{i.cantidad} × {i.nombre}</p>
                  {i.detalle && <small>{i.detalle}</small>}
                </div>
                <div>
                  <p>{pesos(i.precio * i.cantidad)}</p>
                  <button type="button" onClick={() => carrito.quitar(i.id)}>Quitar</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="carrito-total"><span>Total</span><span>{pesos(carrito.total)}</span></p>
          <button type="button" className="boton boton-lleno" onClick={confirmar}>
            Confirmar pedido
          </button>
        </>
      )}
    </dialog>
  );
}
