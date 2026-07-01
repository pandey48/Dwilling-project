import { useInView } from "react-intersection-observer";
import StatCard from "./StatCard";
import { Home, Users, Building2, Star } from "lucide-react";

const stats = [
  {
    icon: Home,
    number: 10000,
    suffix: "+",
    title: "Premium Homes",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Users,
    number: 5000,
    suffix: "+",
    title: "Happy Clients",
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
  {
    icon: Building2,
    number: 350,
    suffix: "+",
    title: "Projects",
    color: "text-orange-500",
    bg: "bg-orange-100",
  },
  {
    icon: Star,
    number: 4.9,
    suffix: "/5",
    decimal: 1,
    title: "Client Rating",
    color: "text-yellow-500",
    bg: "bg-yellow-100",
  },
];

const Stats = () => {
  const { ref } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((item, index) => (
        <StatCard key={index} item={item} index={index} />
      ))}
    </div>
  );
};

export default Stats;