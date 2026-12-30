import { useState } from 'react';
import Adentro from './components/Adentro';
import Carrito from './components/Carrito';
import Experience from './components/Experience';
import Header from './components/Header';
import Pedido from './components/Pedido';
import Pie from './components/Pie';
import Preloader from './components/Preloader';
import useCart from './hooks/useCart';
import useFrameSequence from './hooks/useFrameSequence';

export default function App() {
  const { framesRef, progress, ready } = useFrameSequence();
  const carrito = useCart();
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <Preloader progress={progress} ready={ready} />
      {ready && (
        <>
          <Header cantidad={carrito.cantidad} onAbrirCarrito={() => setAbierto(true)} />
          <main id="inicio">
            <Experience framesRef={framesRef} />
            <Adentro />
            <Pedido
              onAgregar={(item) => {
                carrito.agregar(item);
                setAbierto(true);
              }}
            />
            <Pie />
          </main>
          <Carrito abierto={abierto} onCerrar={() => setAbierto(false)} carrito={carrito} />
        </>
      )}
    </>
  );
}
