const Newsletter = () => {
  return (

    <section
      id="newsletter"
      className="bg-[#efe5d6] py-10 md:py-12 px-4 sm:px-5 border-t border-[#d8c4a8]"
    >

      {/* HEADING */}

      <div className="text-center mb-10">

        <h1 className="text-[32px] sm:text-[38px] md:text-[42px] leading-none font-light tracking-[-1px] text-black mb-4">
          Get The Newsletter

        </h1>

        <p className="text-[#5f5f5f] text-[14px] sm:text-[15px] leading-7 max-w-2xl mx-auto px-2">

          Discover exclusive jewellery stories,
          luxury editorials, trend forecasts and
          premium magazine access curated for
          jewellery enthusiasts worldwide.

        </p>

      </div>

      {/* CARDS */}

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">

        {/* PREMIUM */}

        <div className="group bg-white border border-black/10 rounded-[22px] p-6 sm:p-7">

          <div>

            <h2 className="text-[32px] font-light mb-5">

              Premium

            </h2>

            <div className="space-y-3 text-[#5f5f5f] text-[13px] leading-6 mb-5">

              <p>• Weekly luxury newsletter</p>
              <p>• Exclusive editorial stories</p>
              <p>• Save articles & favourites</p>
              <p>• Global jewellery insights</p>

            </div>

          </div>

          <div>

            <h3 className="text-[34px] font-light mb-1">

              $20

              <span className="text-[16px]">
                /month
              </span>

            </h3>

            <p className="text-[11px] text-[#7a7a7a] mb-5">

              Billed monthly.

            </p>

            <button className="w-full border border-black rounded-full py-3 uppercase tracking-[3px] text-[10px] hover:bg-black hover:text-white transition">

              Join The Club

            </button>

          </div>

        </div>

        {/* ELITE */}

        <div className="group bg-black text-white shadow-2xl rounded-[24px] p-6 sm:p-8">

          <div>

            <p className="uppercase tracking-[3px] text-[9px] text-[#d4b27a] mb-4">

              Best Value

            </p>

            <h2 className="text-[36px] font-light mb-5">

              Elite

            </h2>

            <div className="space-y-3 text-gray-300 text-[13px] leading-6 mb-5">

              <p>• Full magazine access</p>
              <p>• Daily jewellery chronicles</p>
              <p>• VIP member events</p>
              <p>• Curated trend reports</p>
              <p>• Dedicated support</p>

            </div>

          </div>

          <div>

            <h3 className="text-[38px] font-light mb-1">

              $17

              <span className="text-[16px]">
                /month
              </span>

            </h3>

            <p className="text-[11px] text-gray-400 mb-5">

              Annual billing.

            </p>

            <button className="w-full bg-white text-black rounded-full py-3 uppercase tracking-[3px] text-[10px] hover:bg-[#d4b27a] transition">

              Join & Save

            </button>

          </div>

        </div>

        {/* STARTER */}

        <div className="group bg-white border border-black/10 rounded-[22px] p-6 sm:p-7">

          <div>

            <h2 className="text-[32px] font-light mb-5">

              Starter

            </h2>

            <div className="space-y-3 text-[#5f5f5f] text-[13px] leading-6 mb-5">

              <p>• Monthly newsletter</p>
              <p>• Jewellery trend updates</p>
              <p>• Save favourite articles</p>

            </div>

          </div>

          <div>

            <h3 className="text-[34px] font-light mb-1">

              $0

              <span className="text-[16px]">
                /month
              </span>

            </h3>

            <p className="text-[11px] text-[#7a7a7a] mb-5">

              Free forever.

            </p>

            <button className="w-full border border-black rounded-full py-3 uppercase tracking-[3px] text-[10px] hover:bg-black hover:text-white transition">

              Get Newsletter

            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Newsletter