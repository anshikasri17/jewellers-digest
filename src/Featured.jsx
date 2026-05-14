import { useNavigate } from "react-router-dom";

import featured1 from "./assets/featured1.jpeg";
import featured3 from "./assets/featured3.jpeg";
import featured4 from "./assets/featured4.jpeg";

const Featured = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f5f1eb] border-y border-black/10 py-12 md:py-20">

      <div className="max-w-[1700px] mx-auto px-5 sm:px-8 md:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 md:gap-12 items-start">

          {/* LEFT TITLE */}
          <div>

            <h2 className="text-[34px] sm:text-[40px] md:text-[44px]
            leading-[0.95] tracking-[-1px] font-light text-black mb-2">

              Featured
              <br />
              Stories

            </h2>

          </div>

          {/* CARD 1 */}
          <div className="group cursor-pointer">

            <div className="overflow-hidden mb-4 md:mb-5">

              <img
                src={featured1}
                alt="Jewellery"
                className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-[1.03] transition duration-700"
              />

            </div>

            <p className="uppercase tracking-[3px] text-[9px] text-[#b08d57] mb-3">

              Industry Insight

            </p>

            <h3 className="text-[24px] sm:text-[26px] md:text-[28px]
            leading-[1.08] tracking-[-1px] font-light text-black mb-4">

              Inside The World
              <br />
              Of High Jewellery

            </h3>

            <p className="text-[#5f5f5f] text-[14px] leading-7 font-light mb-5">

              A closer look at the artistry and
              precision behind timeless creations.

            </p>

            <button
              onClick={() =>
                navigate("/article/high-jewellery", {
                  state: {
                    openArticle: true,
                    articleType: "high-jewellery",
                  },
                })
              }
              className="uppercase tracking-[3px] text-[10px] border-b border-black pb-1 hover:text-[#b08d57] transition"
            >
              Read More →
            </button>

          </div>

          {/* CARD 2 */}
          <div className="group cursor-pointer">

            <div className="overflow-hidden mb-4 md:mb-5">

              <img
                src={featured3}
                alt="Craftsmanship"
                className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-[1.03] transition duration-700"
              />

            </div>

            <p className="uppercase tracking-[3px] text-[9px] text-[#b08d57] mb-3">

              Craftsmanship

            </p>

            <h3 className="text-[24px] sm:text-[26px] md:text-[28px]
            leading-[1.08] tracking-[-1px] font-light text-black mb-4">

              The Artisans
              <br />
              Behind The Sparkle

            </h3>

            <p className="text-[#5f5f5f] text-[14px] leading-7 font-light mb-5">

              Honouring the masters who keep
              traditional craftsmanship alive.

            </p>

            <button className="uppercase tracking-[3px] text-[10px] border-b border-black pb-1 hover:text-[#b08d57] transition">

              Read More →

            </button>

          </div>

          {/* CARD 3 */}
          <div className="group cursor-pointer">

            <div className="overflow-hidden mb-4 md:mb-5">

              <img
                src={featured4}
                alt="Trend Report"
                className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-[1.03] transition duration-700"
              />

            </div>

            <p className="uppercase tracking-[3px] text-[9px] text-[#b08d57] mb-3">

              Trend Report

            </p>

            <h3 className="text-[24px] sm:text-[26px] md:text-[28px]
            leading-[1.08] tracking-[-1px] font-light text-black mb-4">

              What’s Shaping
              <br />
              Jewellery In 2025

            </h3>

            <p className="text-[#5f5f5f] text-[14px] leading-7 font-light mb-5">

              Key trends, emerging designers
              and global market outlook.

            </p>

            <button className="uppercase tracking-[3px] text-[10px] border-b border-black pb-1 hover:text-[#b08d57] transition">

              Read More →

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Featured;