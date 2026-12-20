export default function FinalProduct() {
  return (
    <section className="relative min-h-screen w-full bg-carbon flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src="/images/final-product.jpg"
            alt="Postre SOY FRESA"
            className="w-full h-auto rounded-lg shadow-2xl"
          />
        </div>
        <div>
          <p className="text-fresa uppercase tracking-[0.3em] text-xs mb-4">
            El resultado
          </p>
          <h2 className="font-serif text-5xl md:text-7xl mb-6">SOY FRESA</h2>
          <p className="text-crema/70 text-base md:text-lg leading-relaxed mb-8">
            El viaje termina, el sabor comienza. Fresas seleccionadas, crema
            artesanal y el crujido perfecto de la galleta. Un postre pensado
            para disfrutar sin apuro.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              className="bg-fresa text-crema px-8 py-3 text-sm uppercase tracking-[0.2em] hover:bg-fresa/90 transition-colors"
            >
              Ver carta
            </a>
            <a
              href="#"
              className="border border-crema/30 text-crema px-8 py-3 text-sm uppercase tracking-[0.2em] hover:border-fresa hover:text-fresa transition-colors"
            >
              Contacto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}