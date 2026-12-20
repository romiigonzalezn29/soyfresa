export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src="/images/hero-strawberry.jpg"
        alt="Fresa fresca"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-carbon/30 via-transparent to-carbon/80" />
      <div className="relative h-full flex flex-col items-center justify-end pb-20 text-center px-6">
        <p className="text-fresa uppercase tracking-[0.3em] text-xs md:text-sm mb-4">
          El origen
        </p>
        <h2 className="font-serif text-4xl md:text-6xl max-w-3xl leading-tight">
          Todo comienza en una fresa.
        </h2>
        <p className="text-crema/70 mt-6 text-sm md:text-base">
          Deslizá para transformarla.
        </p>
        <div className="mt-8 animate-bounce text-fresa text-2xl">↓</div>
      </div>
    </section>
  );
}