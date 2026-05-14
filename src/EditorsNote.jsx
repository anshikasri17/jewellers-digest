import founderImage from "./assets/founder.jpeg";
import magazineCover from "./assets/magazine.jpeg";

const EditorsNote = () => {
  return (
    <section className="bg-[#f3ede5] border-y border-[#ddd2c2] overflow-hidden">

      <div className="grid lg:grid-cols-[1fr_1fr_1.2fr]">

        {/* FOUNDER IMAGE */}

        <div className="overflow-hidden min-h-[320px] lg:min-h-[620px]">
          <img
            src={founderImage}
            alt="Founder"
            className="w-full h-full object-cover hover:scale-[1.02] transition duration-700"
          />
        </div>

        {/* FOUNDER CONTENT */}

        <div className="px-6 sm:px-10 lg:px-12 py-12 lg:py-16 border-t lg:border-t-0 lg:border-l border-[#ddd2c2] bg-[#efe3c9] flex flex-col justify-center">

          <p className="uppercase tracking-[4px] md:tracking-[5px] text-[10px] md:text-[12px] text-[#b08d57] mb-5">
            Founder & Editor In Chief
          </p>

          <h2 className="text-[36px] sm:text-[44px] lg:text-[54px] leading-[1] tracking-[-1px] font-light text-black mb-6">
            Dimple Nahata
          </h2>

          <p className="uppercase tracking-[4px] md:tracking-[5px] text-[10px] md:text-[12px] text-[#b08d57] mb-3">
            Co-Founder
          </p>

          <h3 className="text-[30px] sm:text-[36px] lg:text-[42px] leading-[1] tracking-[-1px] font-light text-black mb-6">
            Riya Kashyap
          </h3>

          <p className="text-[#5f5f5f] text-[14px] md:text-[15px] leading-7 md:leading-8 font-light max-w-md mb-8">
            With a passion for storytelling and a deep
            understanding of the jewellery world,
            Jewellers Digest is dedicated to celebrating
            craftsmanship, creativity and the people who
            shape this timeless industry.
          </p>

          <button className="w-fit uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[12px] border-b border-black pb-2 hover:text-[#b08d57] transition">
            Read Our Journey →
          </button>

        </div>

        {/* MAGAZINE SECTION */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 sm:px-10 lg:px-14 py-12 border-t lg:border-t-0 lg:border-l border-[#ddd2c2]">

          {/* CONTENT */}

          <div>

            <p className="uppercase tracking-[4px] md:tracking-[5px] text-[10px] md:text-[12px] text-[#b08d57] mb-5">
              Latest Magazine
            </p>

            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] leading-[1] tracking-[-1px] font-light text-black mb-6">
              The Winter Issue
              <br />
              Out Now
            </h2>

            <p className="text-[#5f5f5f] text-[14px] md:text-[15px] leading-7 md:leading-8 font-light max-w-sm mb-8">
              Discover in-depth features,
              interviews and the stories
              defining the season.
            </p>

            <a
              href="/magazine.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a1a1a] text-white px-6 md:px-8 py-3 md:py-4 uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-xs hover:bg-[#2b2b2b] transition duration-500 inline-block"
            >
              Explore Magazine
            </a>

          </div>

          {/* MAGAZINE IMAGE */}

          <img
            src={magazineCover}
            alt="Magazine"
            className="w-[180px] sm:w-[220px] lg:w-[260px] shadow-xl hover:scale-[1.02] transition duration-700"
          />

        </div>

      </div>

    </section>
  );
};

export default EditorsNote;