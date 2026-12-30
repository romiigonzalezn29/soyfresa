import { useRef } from 'react';
import { PASOS } from '../config/story';
import useSteps from '../hooks/useSteps';

const CINTA = 'Frutillas frescas ✦ Crema suave ✦ Galletas de chocolate ✦ '.repeat(3);

export default function Experience({ framesRef }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const { paso, irA } = useSteps(stageRef, canvasRef, framesRef);
  const actual = PASOS[paso];

  return (
    <section
      ref={stageRef}
      className="escena"
      data-paso={actual.id}
      style={{ backgroundColor: actual.fondo, color: actual.tinta }}
    >
      <h1 className="sr-only">Creme: frutillas, crema y galletas</h1>

      {PASOS.map((p, i) => (
        <div
          key={p.id}
          className={`paso paso-${p.id} ${i === paso ? 'es-actual' : i < paso ? 'es-pasado' : ''}`}
          inert={i !== paso}
        >
          <h2 className="paso-titulo">{p.titulo}</h2>
          <p className="paso-frase">{p.frase}</p>
          {p.id === 'portada' && (
            <>
              <p className="sello">Hecho<br />al<br />momento</p>
              <p className="indicador">
                Deslizá para armarlo
                <span className="indicador-flecha" aria-hidden="true" />
              </p>
            </>
          )}
          {p.id === 'listo' && (
            <div className="paso-acciones">
              <a className="boton boton-claro" href="#pedir">Pedir ahora</a>
              <button type="button" className="boton" onClick={() => irA(0)}>Ver de nuevo</button>
            </div>
          )}
        </div>
      ))}

      <canvas
        ref={canvasRef}
        className="vaso"
        role="img"
        aria-label="Vaso Creme armándose con frutillas, crema y galletas"
      />

      <nav className="pasos-nav" aria-label="Pasos de la receta">
        {PASOS.slice(1).map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-current={paso === i + 1 ? 'step' : undefined}
            onClick={() => irA(i + 1)}
          >
            {p.nombre}
          </button>
        ))}
      </nav>

      <div className="cinta" aria-hidden="true">
        <span>{CINTA}</span>
        <span>{CINTA}</span>
      </div>
    </section>
  );
}
