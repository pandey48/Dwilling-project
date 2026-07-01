import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Home Buyer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Dwelling made buying my first home incredibly easy. The listings were genuine and the support team was outstanding.",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Property Investor",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The luxury properties and verified listings gave me confidence. I found the perfect investment in just a few days.",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
    review:
      "Beautiful experience from start to finish. Professional agents, transparent pricing, and excellent customer support.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pb-24 pt-28 lg:pb-32 lg:pt-36">

      <div className="absolute  top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80  rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
            Testimonials
          </span>

          <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-500">
            Thousands of happy customers have found their dream property
            with Dwelling.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3 lg:gap-8">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white p-8 shadow-xl transition-all duration-500 hover:shadow-2xl"
            >
              <Quote
                size={40}
                className="text-blue-600 opacity-30"
              />

              <p className="mt-6 leading-8 text-gray-600">
                "{item.review}"
              </p>

              <div className="mt-8 flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>

                  <div className="mt-2 flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill="#FFD700"
                        color="#FFD700"
                      />
                    ))}
                  </div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
