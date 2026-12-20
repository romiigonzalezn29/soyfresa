import { useState } from 'react';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import ScrollCanvas from './components/ScrollCanvas';
import FinalProduct from './components/FinalProduct';
import useFramePreloader from './hooks/useFramePreloader';

export default function App() {
  const { images, progress, loaded } = useFramePreloader();
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && (
        <Preloader progress={progress} onEnter={() => setEntered(true)} />
      )}

      {loaded && (
        <main className={entered ? 'opacity-100' : 'opacity-0'}>
          <Hero />
          <ScrollCanvas images={images} />
          <FinalProduct />
        </main>
      )}
    </>
  );
}