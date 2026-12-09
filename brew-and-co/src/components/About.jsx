function About() {
  const highlights = ['Freshly Roasted', 'Baked Daily', 'Harbour Views']

  return (
    <section id="about" className="bg-amber-100 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-6">
          Our Story
        </h2>

        <div className="space-y-4 text-amber-900 max-w-2xl mx-auto">
          <p>
            Brew &amp; Co. is a family-run café that opened its doors in 2019
            right on the Girne harbour.
          </p>
          <p>
            We serve specialty beans roasted locally and pastries baked fresh
            every morning — a warm meeting place for locals, expats and visitors
            alike.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          {highlights.map((highlight) => (
            <div
              key={highlight}
              className="bg-white rounded-xl border border-amber-200 shadow-sm px-6 py-5"
            >
              <p className="font-semibold text-amber-800">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
