const Founder = () => {
  return (
    <section className="py-32 px-8 bg-[#fdfaf5]">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        <div className="overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
            alt="Founder"
            className="w-full h-[750px] object-cover"
          />

        </div>

        <div>

          <p className="uppercase tracking-[8px] text-xs text-[#b89b72] mb-5">
            Founder & Editorial Vision
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-[0.95] mb-10">

            Dimple Nahata

          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-8">

            As the visionary behind Jewellers Digest,
            Dimple Nahata has cultivated a platform
            that celebrates craftsmanship, innovation,
            luxury storytelling, and the global jewellery industry.

          </p>

          <p className="text-gray-600 text-lg leading-8 mb-10">

            Through editorial narratives, industry features,
            and meaningful conversations,
            the publication continues to inspire
            designers, brands, creators, and jewellery enthusiasts worldwide.

          </p>

          <button className="border border-[#b89b72] px-8 py-4 uppercase tracking-[4px] text-xs hover:bg-[#b89b72] hover:text-white transition duration-500">

            Read Editorial Vision

          </button>

        </div>

      </div>

    </section>
  )
}

export default Founder