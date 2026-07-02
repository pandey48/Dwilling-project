import { motion } from "framer-motion";
import properties from "../Data/Properties";
import PropertyCard from "./PropertyCard";

const FeaturedProperties = () => {
  return (
    <section
      id="featured-properties"
      className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-32 lg:pt-36"
    >
      {/* Background Blur */}
      <div className="absolute -top-32 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-400/10 rounded-full blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="inline-flex items-center rounded-full bg-blue-100 text-blue-600 px-4 py-2 text-sm font-semibold uppercase tracking-[3px]">
            Featured Properties
          </p>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Discover Your
            <span className="block text-blue-600">
              Luxury Dream Home
            </span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-500 text-base sm:text-lg leading-7">
            Browse our hand-picked collection of premium villas,
            apartments, penthouses and luxury residences located in
            India's most desirable destinations.
          </p>
        </motion.div>

        {/* Property Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.12,
                duration: 0.6,
              }}
              viewport={{ once: true }}
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-xl hover:scale-105 transition duration-300">
            View All Properties
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
