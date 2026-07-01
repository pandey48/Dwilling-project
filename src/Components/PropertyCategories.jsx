import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import villa from "../assets/images/category-villa.jpg";
import apartment from "../assets/images/category-apartment.jpg";
import penthouse from "../assets/images/category-penthouse.jpg";
import commercial from "../assets/images/category-commercial.jpg";
import farmhouse from "../assets/images/category-farmhouse.jpg";
import luxury from "../assets/images/category-luxury.jpg";

const categories = [
  {
    title: "Luxury Villas",
    image: villa,
    properties: "320+ Properties",
  },
  {
    title: "Apartments",
    image: apartment,
    properties: "540+ Properties",
  },
  {
    title: "Penthouses",
    image: penthouse,
    properties: "120+ Properties",
  },
  {
    title: "Commercial",
    image: commercial,
    properties: "210+ Properties",
  },
  {
    title: "Farm Houses",
    image: farmhouse,
    properties: "95+ Properties",
  },
  {
    title: "Luxury Homes",
    image: luxury,
    properties: "460+ Properties",
  },
];

const PropertyCategories = () => {
  return (
    <section className="relative w-full overflow-hidden bg-slate-100 pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-32 lg:pt-36">
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-14 text-center lg:mb-16">

          <span className="text-blue-600 uppercase tracking-[4px] font-semibold">
            Property Categories
          </span>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Browse By Category
          </h2>

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
            Explore a wide range of luxury properties carefully
            selected for every lifestyle and budget.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {categories.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-3xl shadow-xl cursor-pointer"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[380px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <p className="text-blue-300 font-medium">
                  {item.properties}
                </p>

                <h3 className="text-white text-3xl font-bold mt-2">
                  {item.title}
                </h3>

                <button className="mt-6 flex items-center gap-2 text-white font-semibold group-hover:text-cyan-300 transition">

                  Explore

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-2 transition"
                  />

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default PropertyCategories;
