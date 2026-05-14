const Magazine = () => {
  return (
    <section className="py-32 px-8 bg-[#f6f1eb]">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-24">

          <p className="uppercase tracking-[8px] text-xs text-[#b89b72] mb-5">
            Digital Publication
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-none">
            Latest Magazine Issue
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-20 items-center">

          <div className="flex justify-center">

            <img
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1974&auto=format&fit=crop"
              alt="Magazine"
              className="w-[420px] shadow-2xl hover:scale-105 transition duration-700"
            />

          </div>

          <div>

            <p className="uppercase tracking-[5px] text-[#b89b72] text-xs mb-5">
              September 2025 Edition
            </p>

            <h3 className="text-5xl md:text-6xl font-light leading-[1] mb-8 text-[#1a1a1a]">
              The Evolution Of Modern Jewellery Storytelling
            </h3>

            <p className="text-gray-600 text-lg leading-8 mb-10">
              Explore exclusive interviews, trend forecasts,
              luxury showcases, designer spotlights,
              and editorial insights from the evolving
              world of luxury jewellery.
            </p>

            <div className="flex gap-5 flex-wrap">

              <button className="bg-[#1a1a1a] text-white px-8 py-4 uppercase tracking-[4px] text-xs hover:bg-[#2b2b2b] transition duration-500">

                Read Online

              </button>

              <button className="border border-[#b89b72] px-8 py-4 uppercase tracking-[4px] text-xs hover:bg-[#b89b72] hover:text-white transition duration-500">

                Download PDF

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Magazine