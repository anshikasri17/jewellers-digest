import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#f5f1eb]/95 backdrop-blur-xl border-b border-black/10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">

          {/* LEFT */}
          <button
            onClick={() => setMenuOpen(true)}
            className="uppercase tracking-[3px] sm:tracking-[5px] text-[10px] sm:text-xs flex items-center gap-2 sm:gap-3 hover:text-[#b08d57] transition flex-shrink-0"
          >
            <span className="text-base sm:text-lg">☰</span>
            <span className="hidden xs:block">Menu</span>
          </button>

          {/* CENTER */}
          <div className="text-center flex-1 px-4 overflow-hidden">

            <h1 className="text-sm sm:text-lg md:text-3xl tracking-[4px] sm:tracking-[8px] md:tracking-[10px] font-light leading-none whitespace-nowrap">
              JEWELLERS DIGEST
            </h1>

            <p className="hidden sm:block uppercase tracking-[2px] md:tracking-[4px] text-[8px] md:text-[10px] text-gray-500 mt-2">
              The Voice Of The Global Jewellery Industry
            </p>

          </div>

          {/* RIGHT */}
         <div className="flex items-center gap-3 sm:gap-5 uppercase tracking-[2px] md:tracking-[4px] text-[8px] sm:text-[10px] text-gray-700">
            <a
              href="#newsletter"
              className="hover:text-[#b08d57] transition"
            >
              Newsletter
            </a>

            <Link
              to="/signin"
              className="hover:text-[#b08d57] transition"
            >
              Sign In
            </Link>

          </div>

        </div>
      </nav>

      {/* EDITORIAL STRIP */}
      <div className="fixed top-[72px] sm:top-[86px] left-0 w-full z-40 bg-[#efe7dc] border-b border-black/10 overflow-x-auto scrollbar-hide">

        <div className="flex whitespace-nowrap min-w-max">

          <a
            href="#luxury"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Luxury Jewellery
          </a>

          <a
            href="#trends"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Global Trends
          </a>

          <a
            href="#editorial-stories"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Editorial Stories
          </a>

          <a
            href="#diamond"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Diamond Innovation
          </a>

          <a
            href="#women-in-jewellery"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Women In Jewellery
          </a>

          <a
            href="#craftsmanship"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] border-r border-black/10 hover:bg-[#e8dcc8] transition"
          >
            Craftsmanship
          </a>

          <a
            href="#heritage"
            className="px-5 sm:px-8 py-3 sm:py-4 text-[9px] sm:text-[11px] uppercase tracking-[3px] sm:tracking-[4px] text-[#b08d57] hover:bg-[#e8dcc8] transition"
          >
            Heritage
          </a>

        </div>
      </div>

      {/* MENU OVERLAY */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm flex items-start justify-center sm:justify-start pt-20 sm:pt-24 px-4 sm:pl-20">

          <div className="bg-[#f8f5f0] w-full max-w-[380px] rounded-2xl shadow-2xl border border-black/10 p-7 sm:p-10 relative animate-fadeIn">

            {/* CLOSE */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-5 text-3xl hover:text-[#b08d57] transition"
            >
              ×
            </button>

            {/* MENU ITEMS */}
            <div className="flex flex-col gap-4 sm:gap-5 mt-4">

              {[
                "Jewellery",
                "Gemstones",
                "Watches",
                "JD Blog",
                "Courses",
                "Exclusive Stories",
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="uppercase tracking-[4px] text-[13px] sm:text-[15px] hover:text-[#b08d57] transition"
                >
                  {item}
                </a>
              ))}

            </div>

            {/* DIVIDER */}
            <div className="my-6 border-t border-black/10"></div>

            {/* BOTTOM */}
            <div className="flex flex-col gap-4">

              <p className="uppercase tracking-[4px] text-[12px] hover:text-[#b08d57] cursor-pointer transition">
                ✦ Join The Club ✦
              </p>

              <Link
                to="/signin"
                className="uppercase tracking-[3px] text-[10px] text-gray-600 hover:text-[#b08d57] transition"
              >
                Sign In
              </Link>

              <p className="uppercase tracking-[3px] text-[10px] text-gray-600 hover:text-[#b08d57] cursor-pointer transition">
                Search
              </p>

              <a
                href="#newsletter"
                className="uppercase tracking-[3px] text-[10px] text-gray-600 hover:text-[#b08d57] transition"
              >
                Newsletter
              </a>

            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;