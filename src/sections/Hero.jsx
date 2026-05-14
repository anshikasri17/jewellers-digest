import { motion } from "framer-motion";
import heroImage from "../assets/hero.jpeg";

const Hero = () => {
  return (
    <section className="pt-[92px] md:pt-[132px] bg-[#f5f1eb] border-b border-black/10 overflow-hidden">

    <div className="grid lg:grid-cols-2 lg:min-h-[720px]">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
         className="flex items-start bg-[#f5f1eb] px-6 sm:px-10 md:px-16 lg:px-[70px] py-8 md:py-10 lg:py-0 order-2 lg:order-1 -mt-2 md:-mt-4"
        >

          <div className="max-w-[720px] w-full">

            <p className="uppercase tracking-[4px] md:tracking-[6px] text-[10px] md:text-[11px] text-[#b08d57] mb-5 md:mb-8">

              Exclusive Feature

            </p>

            <h1 className="text-[48px] sm:text-[62px] md:text-[78px] lg:text-[96px]
            leading-[0.92] tracking-[-2px] md:tracking-[-3.5px]
            font-light text-black mb-6 md:mb-10">

              The New Era
              <br />

              Of Fine Jewellery

            </h1>

            <p className="text-[#444] text-[15px] sm:text-[17px] md:text-[18px]
            leading-[1.9] max-w-[470px] mb-8 md:mb-12 font-light">

              Exploring the future of craftsmanship,
              creativity and sustainable luxury
              shaping the global jewellery landscape.

            </p>

            <button className="bg-black text-white px-7 md:px-10 py-4 md:py-5 uppercase tracking-[3px] md:tracking-[4px] text-[10px] md:text-[11px] hover:bg-[#b08d57] transition duration-500">

              Read The Story

            </button>

          </div>

        </motion.div>

        {/* RIGHT SIDE IMAGE */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative overflow-hidden h-[290px] sm:h-[420px] lg:h-auto order-1 lg:order-2"
        >

          {/* IMAGE */}

          <img
            src={heroImage}
            alt="Luxury Jewellery"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* BLEND */}

          <div className="absolute left-0 top-0 h-full w-12 md:w-16 bg-gradient-to-r from-[#f5f1eb] via-[#f5f1eb]/60 to-transparent" />

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;