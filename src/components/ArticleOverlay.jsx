const ArticleOverlay = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm overflow-y-auto">

      {/* MAIN CONTAINER */}
      <div className="relative min-h-screen bg-[#f8f6f2]">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="fixed top-4 left-4 md:top-8 md:left-8 z-[10000]
          w-11 h-11 md:w-14 md:h-14 rounded-full
          border border-white/70 bg-black/30
          text-white text-2xl md:text-4xl
          flex items-center justify-center
          hover:bg-white hover:text-black
          transition duration-500"
        >
          ×
        </button>

        {/* IMAGE GALLERY */}
        <div className="bg-white py-6 md:py-12 px-4 sm:px-6 md:px-8">

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop"
              alt="Diamond Necklace"
              className="w-full h-[220px] sm:h-[260px] object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"
              alt="Luxury Jewellery"
              className="w-full h-[220px] sm:h-[260px] object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1200&auto=format&fit=crop"
              alt="Craftsmanship"
              className="w-full h-[220px] sm:h-[260px] object-cover"
            />

          </div>

        </div>

        {/* ARTICLE BODY */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-16 py-12 md:py-24">

          {/* CATEGORY */}
          <p className="uppercase tracking-[4px] md:tracking-[6px] text-[10px] md:text-xs text-[#b08d57] mb-6 md:mb-8">

            {article.category}

          </p>

          {/* TITLE */}
          <h1 className="text-[38px] sm:text-[52px] md:text-[72px] lg:text-[96px]
          font-light leading-[0.95] tracking-[-2px]
          text-black mb-8 md:mb-10">

            {article.title}

          </h1>

          {/* META */}
          <div className="flex flex-wrap gap-3 sm:gap-5 md:gap-6
          text-[10px] md:text-xs uppercase tracking-[2px] md:tracking-[4px]
          text-gray-500 border-b border-black/10
          pb-6 md:pb-8 mb-10 md:mb-16">

            <span>{article.date}</span>
            <span>{article.author}</span>
            <span>{article.readTime}</span>

          </div>

          {/* INTRO QUOTE */}
          <p className="text-[24px] sm:text-[30px] md:text-[44px]
          font-light leading-[1.4]
          text-[#1a1a1a] mb-10 md:mb-16 italic">

            “High jewellery is where artistry, rarity, and legacy become one.”

          </p>

          {/* CONTENT */}
          <div className="space-y-7 md:space-y-10 text-[16px] sm:text-[18px] md:text-[20px]
          leading-[2] md:leading-[2.1]
          text-[#2b2b2b] font-light">

            {article.content.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

          </div>

          {/* ENDING */}
          <div className="mt-16 md:mt-24 pt-10 md:pt-12 border-t border-black/10 text-center">

            <p className="uppercase tracking-[4px] md:tracking-[6px]
            text-[10px] md:text-xs text-[#b08d57] mb-5 md:mb-6">

              Jewellers Digest Editorial

            </p>

            <h3 className="text-[28px] sm:text-[38px] md:text-[56px]
            font-light leading-tight mb-8">

              Where luxury is not worn —
              <br />
              it is remembered.

            </h3>

            <button
              onClick={onClose}
              className="border border-black
              px-6 sm:px-8 md:px-10
              py-3 md:py-4
              uppercase tracking-[2px] md:tracking-[4px]
              text-[10px] md:text-xs
              hover:bg-black hover:text-white
              transition duration-500"
            >
              Return To Homepage
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticleOverlay;