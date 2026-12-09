function Hero() {
  return (
    <section
      className="relative w-full min-h-[80vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-amber-950/60" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-amber-50">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Your Daily Cup in the Heart of Girne
        </h1>
        <p className="text-lg md:text-xl text-amber-100 mb-8">
          Specialty coffee, fresh pastries and a cosy corner by the harbour.
        </p>
        <a
          href="#menu"
          className="inline-block bg-amber-700 hover:bg-amber-800 text-amber-50 font-semibold px-8 py-3 rounded-full transition-colors"
        >
          View Menu
        </a>
      </div>
    </section>
  )
}

export default Hero
