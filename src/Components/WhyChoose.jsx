import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  MapPin,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    desc: "Every property is verified by our experts to ensure complete transparency and peace of mind.",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    icon: Wallet,
    title: "Best Market Prices",
    desc: "Luxury homes at competitive prices with no hidden charges or surprises.",
    color: "from-cyan-500 to-teal-500",
    bg: "bg-cyan-100",
    text: "text-cyan-600",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    desc: "Choose from premium properties in India's fastest-growing and most desirable cities.",
    color: "from-orange-400 to-red-500",
    bg: "bg-orange-100",
    text: "text-orange-500",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Agents",
    desc: "Work with experienced professionals committed to making your buying journey seamless.",
    color: "from-violet-500 to-indigo-500",
    bg: "bg-violet-100",
    text: "text-violet-600",
  },
];

const WhyChoose = () => {
  return (
    <section
      id="why-us"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-32 lg:pt-36"
    >
      {/* Background Blur */}
      <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          
          <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-5 py-2 text-center text-sm font-semibold uppercase tracking-[3px] text-blue-600">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-center text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Making Luxury Real Estate
            <span className="block text-center text-blue-600">
              Simple & Trusted
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-500 sm:text-lg">
            We combine verified listings, experienced agents, transparent
            pricing, and premium customer service to help you find your
            dream property with confidence.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="
                  group
                  rounded-3xl
                  border
                  border-white
                  bg-white
                  p-7
                  shadow-lg
                  transition-all
                  duration-500
                  hover:shadow-2xl
                "
              >
                {/* Icon */}
                <div
                  className={`
                    ${item.bg}
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  `}
                >
                  <Icon className={item.text} size={30} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-gray-500">
                  {item.desc}
                </p>

                {/* Bottom Accent */}
                <div
                  className={`
                    mt-6
                    h-1
                    w-16
                    rounded-full
                    bg-gradient-to-r
                    ${item.color}
                  `}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <button
            className="
              rounded-full
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              px-8
              py-4
              font-semibold
              text-white
              shadow-xl
              transition-all
              duration-300
              hover:scale-105
            "
          >
            Explore More
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChoose;
