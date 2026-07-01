import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import {
  ArrowRight,
  Play,
  Star,
  Home,
  Users,
  Building2,
} from "lucide-react";

import HeroSlider from "./HeroSlider";
import SearchCard from "./SearchCard";
import Stats from "./Stats";
import RatingCard from "./RatingCard";
import ScrollIndicator from "./ScrollIndicator";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const x = useTransform(mouseX, [0, 1920], [-30, 30]);
  const y = useTransform(mouseY, [0, 1080], [-30, 30]);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-20 pb-52 lg:pb-36 px-4 sm:px-6 lg:px-8"
    >
      {/* Background */}
      <HeroSlider />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10" />

      {/* Blur Effects */}
      <motion.div
        style={{ x, y }}
        className="absolute top-24 left-4 sm:left-10 w-52 sm:w-72 lg:w-80 h-52 sm:h-72 lg:h-80 rounded-full bg-blue-500/20 blur-[100px] z-20"
      />

      <motion.div
        style={{ x: y, y: x }}
        className="absolute bottom-20 right-4 sm:right-10 w-60 sm:w-80 lg:w-96 h-60 sm:h-80 lg:h-96 rounded-full bg-cyan-500/20 blur-[120px] z-20"
      />

      {/* Hero Content */}
      <div className="relative z-50 mx-auto flex min-h-screen w-full max-w-[1600px] items-center">
        <div className="w-full lg:w-3/5">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl px-4 py-2 text-white text-sm"
          >
            <Star size={16} fill="#FFD700" color="#FFD700" />
            India's #1 Luxury Real Estate
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Find Your
            <span className="block text-blue-400">
              Dream Home
            </span>
            Today
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 max-w-2xl text-gray-200 text-base sm:text-lg lg:text-xl leading-7 sm:leading-8"
          >
            Explore premium villas, apartments, penthouses and luxury homes
            across India's most desirable locations with complete confidence.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <button className="group flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-white font-semibold shadow-xl transition duration-300 hover:scale-105 w-full sm:w-auto">
              Explore Properties
              <ArrowRight className="transition group-hover:translate-x-1" />
            </button>

            <button className="flex items-center justify-center gap-3 rounded-full border border-white/40 backdrop-blur-md px-8 py-4 text-white transition-all duration-300 hover:bg-white hover:text-black w-full sm:w-auto">
              <Play size={18} />
              Watch Video
            </button>
          </motion.div>

          {/* Stats */}
          <div className="mt-10">
            <Stats />
          </div>
        </div>
      </div>

      {/* Rating Card */}
      <div className="hidden xl:block absolute top-36 right-8 z-40">
        <RatingCard />
      </div>

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="hidden 2xl:flex absolute top-40 left-16 bg-white p-4 rounded-2xl shadow-xl z-40"
      >
        <Home className="text-blue-600" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="hidden 2xl:flex absolute top-60 right-1/3 bg-white p-4 rounded-2xl shadow-xl z-40"
      >
        <Building2 className="text-cyan-600" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="hidden 2xl:flex absolute bottom-48 left-20 bg-white p-4 rounded-2xl shadow-xl z-40"
      >
        <Users className="text-orange-500" />
      </motion.div>

      {/* Search Card */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-40 lg:-bottom-20 w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 z-50">
        <SearchCard />
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
};

export default Hero;
