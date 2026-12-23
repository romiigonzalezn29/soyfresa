import { useRef } from 'react';
import { CAPITULOS, FINAL, INTRO, MARCA } from '../config/story';
import useStory from '../hooks/useStory';

export default function Experience({ framesRef }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const { irA, reproducir } = useStory(rootRef, canvasRef, framesRef);

  return (
    <div ref={rootRef} className="escena">
      <h1 className="sr-only">{MARCA}: frutillas, crema y galletas</h1>
      <canvas ref={canvasRef} className="escena-canvas" aria-hidden="true" />

      {/* Portada en capas: título entre el fondo y las frutillas recortadas */}
      <p className="portada-titulo" aria-hidden="true">{MARCA}</p>
      <img className="portada-recorte" src="/images/hero-frutillas.webp" alt="" />

      <div className="luz" aria-hidden="true" />
      <div className="grano" aria-hidden="true" />

      <div className="portada-texto">
        <button type="button" className="boton" onClick={reproducir}>
          Ver cómo se prepara
        </button>
        <p className="indicador">
          Deslizá para armarlo
          <span className="indicador-flecha" aria-hidden="true" />
        </p>
      </div>

      {CAPITULOS.map(({ id, titulo, frase }, i) => (
        <section
          key={id}
          data-capitulo={id}
          className={`capitulo ${i % 2 ? 'capitulo-der' : 'capitulo-izq'}`}
        >
          <h2>{titulo}</h2>
          <p>{frase}</p>
        </section>
      ))}

      <section className="final" aria-label="Postre terminado">
        <div className="final-marca">
          <p className="final-item final-titulo">{MARCA}</p>
          <p className="final-item final-frase">{FINAL.frase}</p>
        </div>
        <div className="final-detalle">
          <ul>
            {FINAL.ingredientes.map((nombre) => (
              <li key={nombre} className="final-item">{nombre}</li>
            ))}
          </ul>
          <div className="final-item final-acciones">
            <a className="boton boton-lleno" href="#pedir">
              Pedir ahora
            </a>
            <button type="button" className="boton" onClick={() => irA(0, 2.5)}>
              Ver de nuevo
            </button>
          </div>
        </div>
      </section>

      <nav className="progreso" aria-label="Momentos de la receta">
        <div className="progreso-barra"><div className="progreso-relleno" /></div>
        {[...CAPITULOS, { id: 'final', titulo: 'Listo', desde: FINAL.desde + 20 }].map(
          ({ id, titulo, desde }) => (
            <button key={id} type="button" onClick={() => irA(INTRO + desde + 30)}>
              {titulo}
            </button>
          )
        )}
      </nav>
    </div>
  );
}
