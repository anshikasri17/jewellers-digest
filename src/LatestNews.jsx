const LatestNews = () => {
  return (
    <section className="py-24 px-8 bg-[#111111]">

      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-14">

          <div>
            <p className="uppercase tracking-[6px] text-sm text-gray-400 mb-3">
              Industry Updates
            </p>

            <h2 className="text-5xl md:text-7xl font-light">
              Latest News
            </h2>
          </div>

          <button className="border border-white px-6 py-3 uppercase tracking-[4px] text-xs hover:bg-white hover:text-black transition">
            View All
          </button>

        </div>

        <div className="space-y-10">

          <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>
              <p className="uppercase tracking-[4px] text-gray-500 text-xs mb-3">
                August 2024
              </p>

              <h3 className="text-3xl font-light">
                India International Jewellery Show Sets New Global Record
              </h3>
            </div>

            <button className="uppercase tracking-[4px] text-sm text-gray-400 hover:text-white transition">
              Read More →
            </button>

          </div>

          <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>
              <p className="uppercase tracking-[4px] text-gray-500 text-xs mb-3">
                September 2024
              </p>

              <h3 className="text-3xl font-light">
                Women Leaders Transforming The Jewellery Industry
              </h3>
            </div>

            <button className="uppercase tracking-[4px] text-sm text-gray-400 hover:text-white transition">
              Read More →
            </button>

          </div>

          <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>
              <p className="uppercase tracking-[4px] text-gray-500 text-xs mb-3">
                Editorial Feature
              </p>

              <h3 className="text-3xl font-light">
                Diamond Trends Shaping Luxury Jewellery In 2025
              </h3>
            </div>

            <button className="uppercase tracking-[4px] text-sm text-gray-400 hover:text-white transition">
              Read More →
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default LatestNews