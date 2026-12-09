const images = [
  { src: '/images/gallery/latte.jpg', alt: 'A cup of latte with delicate latte art' },
  { src: '/images/gallery/croissant.jpg', alt: 'Fresh golden croissants on a bakery tray' },
  { src: '/images/gallery/espresso.jpg', alt: 'A small cup of rich espresso' },
  { src: '/images/gallery/beans.jpg', alt: 'Close-up of roasted coffee beans' },
  { src: '/images/gallery/barista.jpg', alt: 'A barista pouring coffee behind the counter' },
  { src: '/images/gallery/cup.jpg', alt: 'A coffee cup resting on a café table' },
]

function Gallery() {
  return (
    <section id="gallery" className="bg-amber-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-10">
          Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image) => (
            <div
              key={image.src}
              className="group overflow-hidden rounded-xl border border-amber-200 shadow-sm"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
