const EditorialStories = () => {
  return (
    <section
      id="editorial-stories"
      className="bg-[#f8f3eb] py-16 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-14 lg:gap-20 items-center">

        {/* IMAGE */}
        <div className="overflow-hidden rounded-[24px] md:rounded-[32px]">

          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400"
            alt="Editorial Stories"
            className="w-full h-[320px] sm:h-[450px] md:h-[550px] lg:h-[650px] object-cover hover:scale-105 transition duration-700"
          />

        </div>

        {/* CONTENT */}
        <div>

          <p className="uppercase tracking-[4px] md:tracking-[5px] text-[10px] md:text-[11px] text-[#b08d57] mb-5 md:mb-6">
            Editorial Stories
          </p>

          <h2 className="text-[38px] sm:text-[52px] md:text-[64px] leading-[1] font-light mb-6 md:mb-10 text-black">
            Stories Behind
            <br />
            Every Sparkle
          </h2>

          <p className="text-[#5f5f5f] text-[15px] md:text-[18px] leading-8 md:leading-9 mb-8 max-w-[620px]">
            Dive into captivating editorials,
            luxury campaigns, celebrity jewellery
            moments and artistic narratives from
            the world’s most iconic luxury brands.
          </p>

          <button className="border border-black rounded-full px-7 md:px-10 py-3 md:py-4 uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[11px] hover:bg-black hover:text-white transition duration-500">
            Read Editorials
          </button>

        </div>

      </div>
    </section>
  )
}

export default EditorialStories