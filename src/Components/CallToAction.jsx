import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";

export default function CallToAction() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-40"
    >
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920"
        alt="Luxury Home"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/80" />

      {/* Blur Effects */}
      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-blue-600/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[160px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            rounded-3xl
            border
            border-white/20
            bg-white/10
            backdrop-blur-xl
            p-8
            sm:p-12
            lg:p-16
            text-center
            shadow-2xl
          "
        >
          <span className="inline-flex rounded-full bg-white/20 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
            Let's Get Started
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-6xl">
            Ready To Find
            <span className="block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Your Dream Home?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-gray-200 sm:text-lg lg:text-xl">
            Discover premium villas, apartments, penthouses, and luxury homes
            with verified listings, trusted agents, and transparent pricing.
            Your perfect property is just one click away.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <button
              className="
                group
                flex
                w-full
                sm:w-auto
                items-center
                justify-center
                gap-3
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
              Explore Properties

              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
            </button>

            <button
              className="
                flex
                w-full
                sm:w-auto
                items-center
                justify-center
                gap-3
                rounded-full
                border
                border-white/40
                bg-white/10
                px-8
                py-4
                font-semibold
                text-white
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
              "
            >
              <PhoneCall size={18} />
              Contact Agent
            </button>

          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/20 pt-10 md:grid-cols-4">

            <div>
              <h3 className="text-3xl font-bold text-white">10K+</h3>
              <p className="mt-2 text-sm text-gray-300">Properties</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">5K+</h3>
              <p className="mt-2 text-sm text-gray-300">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">350+</h3>
              <p className="mt-2 text-sm text-gray-300">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">4.9★</h3>
              <p className="mt-2 text-sm text-gray-300">Customer Rating</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
