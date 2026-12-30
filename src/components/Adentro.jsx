const CAPAS = [
  ['galletas', 'Galletas', 'De chocolate, el crujido del final.'],
  ['frutillas', 'Frutillas', 'Cortadas en el momento.'],
  ['crema', 'Crema', 'Suave, en capas generosas.'],
];

export default function Adentro() {
  return (
    <section id="adentro" className="adentro">
      <h2 className="titulo-seccion">Qué hay adentro</h2>
      <div className="adentro-escena">
        <img src="/vaso/frame_0375.webp" alt="Vaso Creme por capas" width="720" height="1280" />
        {CAPAS.map(([id, nombre, detalle]) => (
          <div key={id} className={`capa capa-${id}`}>
            <h3>{nombre}</h3>
            <p>{detalle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
