const Events = () => {
  return (
    <section className="py-32 px-8 bg-[#f6f1eb]">

      <div className="max-w-7xl mx-auto">

        <div className="mb-20">

          <p className="uppercase tracking-[8px] text-xs text-[#b89b72] mb-5">
            Upcoming Events
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-[0.95] text-[#1a1a1a]">
            Jewellery Industry Gatherings
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border border-black/10 bg-[#fdfaf5] p-10 hover:border-[#b89b72] hover:-translate-y-2 transition duration-500 shadow-sm">

            <p className="uppercase tracking-[4px] text-xs text-[#b89b72] mb-4">
              Mumbai · India
            </p>

            <h3 className="text-3xl font-light mb-5 text-[#1a1a1a]">
              IIJS Premiere 2025
            </h3>

            <p className="text-gray-600 leading-7">
              The world's leading jewellery exhibition
              connecting luxury brands, designers,
              manufacturers, and retailers.
            </p>

          </div>

          <div className="border border-black/10 bg-[#fdfaf5] p-10 hover:border-[#b89b72] hover:-translate-y-2 transition duration-500 shadow-sm">

            <p className="uppercase tracking-[4px] text-xs text-[#b89b72] mb-4">
              Dubai · UAE
            </p>

            <h3 className="text-3xl font-light mb-5 text-[#1a1a1a]">
              International Diamond Summit
            </h3>

            <p className="text-gray-600 leading-7">
              A global platform discussing innovation,
              sustainability, and future trends in luxury jewellery.
            </p>

          </div>

          <div className="border border-black/10 bg-[#fdfaf5] p-10 hover:border-[#b89b72] hover:-translate-y-2 transition duration-500 shadow-sm">

            <p className="uppercase tracking-[4px] text-xs text-[#b89b72] mb-4">
              Paris · France
            </p>

            <h3 className="text-3xl font-light mb-5 text-[#1a1a1a]">
              Couture Jewellery Week
            </h3>

            <p className="text-gray-600 leading-7">
              An exclusive editorial showcase featuring
              luxury jewellery houses and emerging designers.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Events