import useCounter from "../hooks/useCounter";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const StatCard = ({ item, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const value = useCounter(item.number, inView);

  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg}`}>
        <Icon className={item.color} size={28} />
      </div>

      <h2 className="text-white text-3xl font-bold mt-5">
        {value.toFixed(item.decimal || 0)}
        {item.suffix}
      </h2>

      <p className="text-gray-300 mt-2">{item.title}</p>
    </motion.div>
  );
};

export default StatCard;