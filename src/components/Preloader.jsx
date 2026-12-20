import { useState } from 'react';

export default function Preloader({ progress, onEnter }) {
  const [entering, setEntering] = useState(false);

  const handleClick = () => {
    setEntering(true);
    // Pequeño delay para animación de salida
    setTimeout(() => onEnter(), 600);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-carbon transition-opacity duration-700 ${
        entering ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center px-6">
        <p className="text-fresa uppercase tracking-[0.3em] text-sm mb-4">
          Experiencia inmersiva
        </p>
        <h1 className="font-serif text-5xl md:text-7xl text-crema mb-6">
          SOY FRESA
        </h1>
        <p className="text-crema/60 max-w-md mx-auto mb-10 text-sm md:text-base">
          Activá el sonido y mirá en pantalla completa para vivir el viaje
          desde el origen hasta el postre.
        </p>

        {progress < 100 ? (
          <div className="w-64 mx-auto">
            <div className="h-[2px] bg-crema/10 w-full overflow-hidden">
              <div
                className="h-full bg-fresa transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-crema/50 text-xs mt-3 tracking-widest">
              CARGANDO EL VIAJE {progress}%
            </p>
          </div>
        ) : (
          <button
            onClick={handleClick}
            className="group inline-flex items-center gap-3 border border-fresa px-8 py-3 text-sm uppercase tracking-[0.2em] text-crema hover:bg-fresa transition-colors duration-300"
          >
            Entrar
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        )}
      </div>
    </div>
  );
}