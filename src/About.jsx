import aboutLeft from "./assets/about1.jpeg";
import aboutRight from "./assets/about2.jpeg";

const About = () => {
  return (
    <section className="bg-black text-white overflow-hidden">

      <div className="grid lg:grid-cols-4">

        {/* LEFT IMAGE */}
        <div className="flex items-center justify-center bg-black h-[280px] sm:h-[380px] lg:h-auto">
          <img
            src={aboutLeft}
            alt="Jewellery"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ABOUT TEXT */}
        <div className="px-6 sm:px-8 md:px-10 py-10 md:py-14 border-b lg:border-b-0 lg:border-r border-[#b08d57] flex flex-col justify-center">

          <p className="uppercase tracking-[4px] md:tracking-[6px] text-[11px] md:text-[14px] text-[#c8a46b] mb-5 md:mb-6">
            About Us
          </p>

          <p className="text-[13px] md:text-[14px] leading-[2] text-[#d7d7d7] font-light max-w-[500px] mb-8 md:mb-10">

            We are the storytellers of classic beauty and artistry,
            transcending beyond a mere jewellery publication.

            Our mission is to spotlight the hidden heroes who create
            magnificent pieces and honour the legacy, creativity
            and craftsmanship of the jewellery industry.

          </p>

          <button className="uppercase tracking-[3px] md:tracking-[4px] text-[10px] border-b border-[#c8a46b] text-[#c8a46b] pb-2 w-fit hover:text-white transition">
            Read More →
          </button>

        </div>

        {/* RIGHT CONTENT */}
        <div className="px-6 sm:px-8 md:px-10 py-10 md:py-14 flex flex-col justify-center border-b lg:border-b-0 border-[#b08d57]">

          <p className="uppercase tracking-[4px] md:tracking-[6px] text-[11px] md:text-[14px] text-[#c8a46b] mb-6 md:mb-8">

            Curating The Stories For You

          </p>

          <div className="space-y-5 md:space-y-6 text-[13px] md:text-[14px] leading-[2] text-[#d7d7d7] font-light">

            <div className="flex items-start gap-3">
              <span className="text-[#c8a46b] mt-[2px]">✓</span>

              <p>
                We capture the essence of your brand's craftsmanship
                and narrative in our unparalleled jewellery magazine.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-[#c8a46b]">✓</span>

              <p>
                Industry trends & expert analysis
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-[#c8a46b]">✓</span>

              <p>
                Artisan stories & heritage insights
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-[#c8a46b]">✓</span>

              <p>
                Global reach & premium visibility
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex items-center justify-center bg-black h-[280px] sm:h-[380px] lg:h-auto">
          <img
            src={aboutRight}
            alt="Luxury Jewellery"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

    </section>
  );
};

export default About;