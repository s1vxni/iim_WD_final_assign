import { BUSINESS_INFO } from "../data/business";
import { CAFE_IMAGES } from "../data/menu";
import { SafeImage } from "./SafeImage";

const PILLARS = [
  {
    number: "01.",
    title: "Warm Neighbourhood Atmosphere",
    body: "Located right along Nyanapahalli Main Road in DLF Newtown, the space is designed for quiet solo coffee breaks, casual conversations, and unhurried evening visits.",
  },
  {
    number: "02.",
    title: "Balanced Coffee Experience",
    body: "From hot espresso classics and creamy lattes to chilled cold coffees and light café bites, the focus stays on consistent pours and approachable everyday flavours.",
  },
  {
    number: "03.",
    title: "Flexible Ways to Visit",
    body: "Settle in for dine-in comfort, swing by for quick takeaway on your way across Akshayanagar, or order through delivery options at ₹1–₹200 per person.",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#0F0B09] border-b border-[#D4A373]/12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#C89B6E] mb-2">
              About {BUSINESS_INFO.name}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] text-balance mb-5">
              A Familiar Corner for Daily Coffee in Akshayanagar.
            </h2>
            <p className="text-base text-[#C2B7AB] leading-relaxed mb-4">
              Mud Cups DLF Newtown is a neighbourhood coffee shop built around a simple idea: good
              coffee and welcoming seating shouldn’t feel formal or out of reach. Whether you live
              nearby in DLF Newtown or are passing through Akshayanagar, it’s an easy place to step
              in, slow down, and enjoy a freshly prepared cup.
            </p>
            <p className="text-base text-[#B8ADA2] leading-relaxed mb-8">
              With morning hours starting from{" "}
              <span className="text-[#F5EFE6]">8:30 AM onwards</span> and doors staying open until{" "}
              <span className="text-[#F5EFE6]">10:30 PM</span>, the café welcomes early commuters,
              afternoon regulars, and late-evening conversations alike.
            </p>

            {/* Three Grounded Editorial Pillars */}
            <div className="space-y-5 pt-6 border-t border-[#D4A373]/15">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex items-start gap-4">
                  <span className="font-display text-lg font-semibold text-[#C89B6E] tabular-nums shrink-0 pt-0.5">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#B8ADA2] mt-1 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two-Photo Architectural Stack */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <div className="sm:col-span-12 rounded-2xl overflow-hidden border border-[#D4A373]/15 bg-[#181310] aspect-[16/9]">
              <SafeImage
                src={CAFE_IMAGES.cafeInterior}
                alt="Warm café interior ambiance inspiration for Mud Cups DLF Newtown"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-[#D4A373]/15 bg-[#181310] aspect-[4/3]">
              <SafeImage
                src={CAFE_IMAGES.baristaPrep}
                alt="Barista pouring textured milk for latte art"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-5 rounded-2xl bg-[#181310] border border-[#D4A373]/15 p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#C89B6E] mb-2">
                  Reasons to Stop By
                </p>
                <ul className="space-y-2.5 text-sm text-[#D6CBC0]">
                  <li>· Morning espresso from 8:30 AM</li>
                  <li>· Chilled coffee & light bites</li>
                  <li>· Honest ₹1–₹200 range</li>
                  <li>· Dine-in, takeaway & delivery</li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center text-xs font-semibold text-[#E2B887] hover:underline"
              >
                Plan your visit →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
