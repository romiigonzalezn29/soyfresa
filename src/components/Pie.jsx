import { MARCA } from '../config/story';
import { PREGUNTAS } from '../config/tienda';

export default function Pie() {
  return (
    <>
      <section id="preguntas" className="seccion preguntas">
        <h2>Preguntas frecuentes</h2>
        {PREGUNTAS.map(([pregunta, respuesta]) => (
          <details key={pregunta}>
            <summary>{pregunta}</summary>
            <p>{respuesta}</p>
          </details>
        ))}
      </section>
      <footer className="pie">
        <p className="pie-marca">{MARCA}</p>
        <p>Frutillas, crema y galletas. Se arma frente a vos.</p>
        <small>© 2026 {MARCA} · Marca ficticia creada para portfolio. No se toman pedidos reales.</small>
      </footer>
    </>
  );
}
