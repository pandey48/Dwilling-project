import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

const agents = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Senior Property Consultant",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    experience: "8+ Years",
    properties: "250+",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Luxury Home Specialist",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    experience: "6+ Years",
    properties: "180+",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Commercial Property Expert",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    experience: "10+ Years",
    properties: "320+",
  },
  {
    id: 4,
    name: "Neha Singh",
    role: "Investment Advisor",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    experience: "7+ Years",
    properties: "210+",
  },
];

export default function OurAgents() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-28 lg:pb-32 lg:pt-36">
      <div className="absolute -top-24 left-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
            Meet Our Experts
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Our Professional Agents
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-500">
            Our experienced real estate professionals are here to help you
            find your dream property.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative overflow-hidden">

                <img
                  src={agent.image}
                  alt={agent.name}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              </div>

              <div className="p-6">

                <h3 className="text-xl font-bold text-gray-900">
                  {agent.name}
                </h3>

                <p className="mt-1 text-blue-600 font-medium">
                  {agent.role}
                </p>

                <div className="mt-5 flex justify-between rounded-2xl bg-slate-100 p-4">

                  <div className="text-center">
                    <h4 className="font-bold">{agent.experience}</h4>
                    <p className="text-xs text-gray-500">Experience</p>
                  </div>

                  <div className="text-center">
                    <h4 className="font-bold">{agent.properties}</h4>
                    <p className="text-xs text-gray-500">Properties</p>
                  </div>

                </div>

                <div className="mt-6 flex justify-center gap-4">

                  {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                    <button
                      key={i}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition hover:bg-blue-600 hover:text-white"
                    >
                      <Icon size={18} />
                    </button>
                  ))}

                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">

                  <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-white transition hover:bg-blue-700">
                    <Phone size={16} />
                    Call
                  </button>

                  <button className="flex items-center justify-center gap-2 rounded-xl border border-blue-600 py-3 text-blue-600 transition hover:bg-blue-600 hover:text-white">
                    <Mail size={16} />
                    Email
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
