function Visit() {
  return (
    <section id="visit" className="bg-amber-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-10">
          Visit Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-amber-200 shadow-sm p-6 md:p-8">
            <h3 className="text-xl font-bold text-amber-800 mb-4">Find Us</h3>

            <p className="text-amber-900 mb-6">
              12 Harbour Road, Girne, North Cyprus
            </p>

            <h4 className="font-semibold text-amber-800 mb-2">Opening Hours</h4>
            <ul className="space-y-1 text-amber-900 mb-6">
              <li className="flex justify-between gap-4">
                <span>Monday to Friday</span>
                <span className="font-medium">7:00-21:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="font-medium">8:00-22:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="font-medium">9:00-19:00</span>
              </li>
            </ul>

            <p className="text-amber-900 mb-6">
              Phone:{' '}
              <a href="tel:+905391103320" className="font-medium hover:text-amber-700">
                +90 539 110 33 20
              </a>
            </p>

            <a
              href="https://wa.me/905391103320"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-amber-700 hover:bg-amber-800 text-amber-50 font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-amber-200 shadow-sm min-h-[320px]">
            <iframe
              title="Kyrenia Harbour map"
              src="https://www.google.com/maps?q=Kyrenia%20Harbour&output=embed"
              className="w-full h-full min-h-[320px]"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Visit
