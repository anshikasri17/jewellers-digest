const Spotlight = () => {
  return (
    <section className="py-32 px-8 bg-[#efe7dc] overflow-hidden">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1974&auto=format&fit=crop"
            alt="Luxury Jewellery"
            className="w-full h-[750px] object-cover"
          />

          <div className="absolute -bottom-10 -right-4 md:-right-10 bg-[#fdfaf5] p-10 border border-black/10 max-w-sm shadow-xl">

            <p className="uppercase tracking-[5px] text-xs text-[#b89b72] mb-4">
              Exclusive Feature
            </p>

            <h3 className="text-3xl font-light leading-tight text-[#1a1a1a]">
              Modern Jewellery Narratives Through Design
            </h3>

          </div>

        </div>

        <div>

          <p className="uppercase tracking-[8px] text-xs text-[#b89b72] mb-5">
            Luxury Spotlight
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-[0.95] mb-10 text-[#1a1a1a]">
            Celebrating Craftsmanship & Innovation
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-8">
            From timeless diamonds to contemporary artistry,
            Jewellers Digest explores the evolving language
            of luxury jewellery through immersive editorial storytelling.
          </p>

          <p className="text-gray-600 text-lg leading-8 mb-10">
            Discover visionary designers, iconic collections,
            emerging trends, and the future of jewellery
            across global luxury markets.
          </p>

          <button className="border border-[#b89b72] px-8 py-4 uppercase tracking-[4px] text-xs hover:bg-[#b89b72] hover:text-white transition duration-500">

            Discover More

          </button>

        </div>

      </div>

    </section>
  )
}

export default Spotlight