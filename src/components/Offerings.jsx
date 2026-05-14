import {
  Users,
  BarChart3,
  Handshake,
  Gem,
} from "lucide-react"

const Offerings = () => {
  const offerings = [
    {
      icon: Users,
      title: "Wide Audience Access",
      desc:
        "Engage with key decision-makers, influencers and jewellery enthusiasts worldwide.",
    },
    {
      icon: BarChart3,
      title: "Data-Powered Insights",
      desc:
        "Leverage market research and trend forecasts to refine your strategy.",
    },
    {
      icon: Handshake,
      title: "Collaborative Strategies",
      desc:
        "Partner with industry leaders to elevate your brand's presence and impact.",
    },
    {
      icon: Gem,
      title: "Captivating Narratives",
      desc:
        "Showcase your story through powerful content and visuals that inspire.",
    },
  ]

  return (
    <section className="bg-[#f7f5f2] py-12 sm:py-14 md:py-16 border-t border-[#ddd6cb] overflow-hidden">

      {/* HEADING */}
      <div className="text-center mb-10 md:mb-14 px-4">

        <h2 className="uppercase tracking-[4px] sm:tracking-[6px] md:tracking-[7px] text-[14px] sm:text-[16px] md:text-[18px] text-[#3b3128] font-light leading-relaxed">

          Our Distinctive Offerings

        </h2>

      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-6 px-5 sm:px-8 md:px-10 lg:px-12">

        {offerings.map((item, index) => {
          const Icon = item.icon

          return (
            <div
              key={index}
              className="flex flex-col items-center text-center px-2 sm:px-4 md:px-6"
            >

              {/* ICON */}
              <div className="mb-5">

                <Icon
                  size={36}
                  strokeWidth={1.2}
                  className="text-[#b08d57]"
                />

              </div>

              {/* TITLE */}
              <h3 className="text-[15px] sm:text-[16px] text-[#2d241c] font-medium mb-3 leading-snug">

                {item.title}

              </h3>

              {/* DESCRIPTION */}
              <p className="text-[13px] sm:text-[14px] leading-[1.9] text-[#6f655b] font-light max-w-[240px] mx-auto">

                {item.desc}

              </p>

            </div>
          )
        })}

      </div>

    </section>
  )
}

export default Offerings