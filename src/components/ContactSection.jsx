import { Mail, MapPin } from "lucide-react"

const ContactSection = () => {
  return (
    <section className="bg-[#f3ece4] border-t border-[#d8d2c8] py-12 sm:py-14 md:py-16 overflow-hidden">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 px-5 sm:px-8 md:px-10 lg:px-12 gap-12 md:gap-x-12 lg:gap-x-20">

        {/* LEFT - CONTACT */}
        <div className="text-center md:text-left">

          <h3 className="uppercase tracking-[3px] sm:tracking-[4px] text-[11px] sm:text-[12px] text-[#a07c4f] mb-5">

            Contact Us For More Info

          </h3>

          <p className="text-[20px] sm:text-[22px] text-[#2c241c] mb-5 font-light">

            +91 9874676890

          </p>

          <div className="flex items-start justify-center md:justify-start gap-2 text-[13px] sm:text-[14px] text-[#6f655b] mb-3">

            <MapPin
              size={16}
              className="text-[#a07c4f] mt-[2px] flex-shrink-0"
            />

            <span>
              4 R.N. Mukherjee Road, Kolkata
            </span>

          </div>

          <div className="flex items-start justify-center md:justify-start gap-2 text-[13px] sm:text-[14px] text-[#6f655b] break-all">

            <Mail
              size={16}
              className="text-[#a07c4f] mt-[2px] flex-shrink-0"
            />

            <span>
              info@jewellersdigest.com
            </span>

          </div>

        </div>

        {/* CENTER - SOCIAL */}
        <div className="text-center md:border-l md:border-r border-[#d8d2c8] md:px-8 lg:px-10 py-2">

          <h3 className="uppercase tracking-[3px] sm:tracking-[4px] text-[11px] sm:text-[12px] text-[#a07c4f] mb-6">

            Connect With Us

          </h3>

          <div className="flex justify-center gap-4 sm:gap-5 mb-6">

            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-[#a07c4f] text-[#a07c4f] hover:bg-[#a07c4f] hover:text-white transition cursor-pointer text-sm">

              f

            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-[#a07c4f] text-[#a07c4f] hover:bg-[#a07c4f] hover:text-white transition cursor-pointer text-sm">

              ig

            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-[#a07c4f] text-[#a07c4f] hover:bg-[#a07c4f] hover:text-white transition cursor-pointer text-sm">

              in

            </div>

          </div>

          <p className="text-[13px] sm:text-[14px] text-[#6f655b] break-all">

            www.jewellersdigest.com

          </p>

        </div>

        {/* RIGHT - NEWSLETTER */}
        <div className="text-center md:text-right">

          <h3 className="uppercase tracking-[3px] sm:tracking-[4px] text-[11px] sm:text-[12px] text-[#a07c4f] mb-5">

            Stay Connected

          </h3>

          <p className="text-[13px] sm:text-[14px] text-[#6f655b] mb-6 leading-[1.9] max-w-[320px] md:ml-auto">

            Subscribe to our newsletter for the latest stories,
            trends and industry updates.

          </p>

          <button className="bg-black text-white px-5 sm:px-6 py-3 text-[11px] sm:text-[12px] tracking-[2px] sm:tracking-[3px] hover:bg-[#a07c4f] transition">

            SUBSCRIBE NOW

          </button>

        </div>

      </div>

    </section>
  )
}

export default ContactSection