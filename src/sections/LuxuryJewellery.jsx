const LuxuryJewellery = () => {
  return (
    <section
      id="luxury"
      className="bg-[#f8f3eb] py-16 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">

        {/* IMAGE */}
        <div className="overflow-hidden rounded-[22px] md:rounded-[32px] order-1">

          <img
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1400"
            alt="Luxury Jewellery"
            className="w-full h-[340px] sm:h-[480px] md:h-[560px] lg:h-[650px] object-cover hover:scale-105 transition duration-700"
          />

        </div>

        {/* CONTENT */}
        <div className="order-2">

          <p className="uppercase tracking-[4px] md:tracking-[5px] text-[10px] md:text-[11px] text-[#b08d57] mb-5 md:mb-6">

            Luxury Jewellery

          </p>

          <h2 className="text-[38px] sm:text-[52px] md:text-[64px] leading-[1] font-light mb-6 md:mb-10 text-black">

            The Art Of
            <br />
            Timeless Elegance

          </h2>

          <p className="text-[#5f5f5f] text-[15px] sm:text-[17px] md:text-[18px] leading-8 md:leading-9 mb-8 max-w-[650px]">

            Explore rare high jewellery collections,
            exceptional craftsmanship and global maisons
            redefining luxury through diamonds, gemstones
            and contemporary artistry.

          </p>

          <button className="border border-black rounded-full px-7 md:px-10 py-3 md:py-4 uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[11px] hover:bg-black hover:text-white transition duration-500">

            Explore Stories

          </button>

        </div>

      </div>

    </section>
  )
}

export default LuxuryJewellery