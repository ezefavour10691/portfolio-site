import menu from '../data/menu'

function Menu() {
  return (
    <section id="menu" className="bg-amber-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-800 text-center mb-10">
          Our Menu
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {menu.map((category) => (
            <div
              key={category.name}
              className="bg-white rounded-xl shadow-sm border border-amber-200 p-6"
            >
              <h3 className="text-xl font-bold text-amber-800 mb-4 pb-2 border-b border-amber-200">
                {category.name}
              </h3>

              <ul className="space-y-4">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-amber-900">
                        {item.name}
                      </span>
                      <span className="font-medium text-amber-700 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
