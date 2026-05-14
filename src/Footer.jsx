const Footer = () => {
  return (
    <footer className="bg-[#111111] border-t border-white/10 py-20 px-8 text-white">

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-14">

        <div>

          <h2 className="text-2xl tracking-[8px] font-light mb-6">
            JEWELLERS DIGEST
          </h2>

          <p className="text-gray-400 leading-8">
            A luxury editorial platform celebrating
            craftsmanship, innovation, storytelling,
            and the evolving future of jewellery worldwide.
          </p>

        </div>

        <div>

          <h4 className="uppercase tracking-[5px] text-xs mb-6 text-[#d6b98c]">
            Explore
          </h4>

          <div className="space-y-4 text-gray-400">

            <p className="hover:text-white transition cursor-pointer">
              Articles
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Magazine
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Events
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Editorial
            </p>

          </div>

        </div>

        <div>

          <h4 className="uppercase tracking-[5px] text-xs mb-6 text-[#d6b98c]">
            Connect
          </h4>

          <div className="space-y-4 text-gray-400">

            <p className="hover:text-white transition cursor-pointer">
              Instagram
            </p>

            <p className="hover:text-white transition cursor-pointer">
              LinkedIn
            </p>

            <p className="hover:text-white transition cursor-pointer">
              YouTube
            </p>

            <p className="hover:text-white transition cursor-pointer">
              Email
            </p>

          </div>

        </div>

        <div>

          <h4 className="uppercase tracking-[5px] text-xs mb-6 text-[#d6b98c]">
            Newsletter
          </h4>

          <input
            type="text"
            placeholder="Your email"
            className="w-full bg-transparent border border-white/20 px-5 py-4 outline-none placeholder:text-gray-500"
          />

          <button className="mt-4 w-full bg-[#d6b98c] text-black py-4 uppercase tracking-[4px] text-xs hover:bg-[#e7cfab] transition duration-500">

            Subscribe

          </button>

        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-gray-500 text-sm flex flex-col md:flex-row justify-between gap-4">

        <p>
          © 2025 Jewellers Digest
        </p>

        <p>
          Designed For A Luxury Editorial Experience
        </p>

      </div>

    </footer>
  )
}

export default Footer