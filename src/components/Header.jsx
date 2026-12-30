import { MARCA } from '../config/story';

export default function Header({ cantidad, onAbrirCarrito }) {
  return (
    <header className="header">
      <a href="#inicio" className="header-marca">{MARCA}</a>
      <nav aria-label="Principal">
        <a href="#adentro">Ingredientes</a>
        <a href="#pedir">Armá el tuyo</a>
        <a href="#preguntas">Preguntas</a>
      </nav>
      <button type="button" className="boton" onClick={onAbrirCarrito}>
        Pedido ({cantidad})
      </button>
    </header>
  );
}
