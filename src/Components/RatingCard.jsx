import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";

import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";

const RatingCard = () => {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 4,
        ease: "easeInOut",
      }}
      className="w-[340px] rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/20 shadow-2xl p-6"
    >
      {/* Top */}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-200 text-sm">
            Customer Rating
          </p>

          <h2 className="text-4xl font-bold text-white mt-1">
            4.9
          </h2>
        </div>

        <div className="flex items-center gap-1 bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold">
          <Star fill="black" size={18} />

          4.9/5
        </div>
      </div>

      {/* Stars */}

      <div className="flex mt-4 gap-1">
        {[1, 2, 3, 4, 5].map((item) => (
          <Star
            key={item}
            fill="#FFD700"
            color="#FFD700"
            size={20}
          />
        ))}
      </div>

      {/* Review */}

      <p className="text-gray-200 mt-5 leading-7">
        Trusted by thousands of professionals searching
        for luxury homes across India.
      </p>

      {/* Users */}

      <div className="flex items-center mt-6">
        <img
          src={user1}
          className="w-12 h-12 rounded-full border-2 border-white object-cover"
          alt=""
        />

        <img
          src={user2}
          className="-ml-4 w-12 h-12 rounded-full border-2 border-white object-cover"
          alt=""
        />

        <img
          src={user3}
          className="-ml-4 w-12 h-12 rounded-full border-2 border-white object-cover"
          alt=""
        />

        <div className="ml-4">
          <h3 className="text-white font-semibold">
            12,000+
          </h3>

          <p className="text-gray-300 text-sm">
            Happy Customers
          </p>
        </div>
      </div>

      {/* Bottom */}

      <div className="mt-6 pt-5 border-t border-white/20 flex items-center justify-between">

        <div>

          <h4 className="text-white font-semibold">
            Premium Villa
          </h4>

          <div className="flex items-center gap-2 mt-2 text-gray-300 text-sm">
            <MapPin size={15} />

            Hyderabad, India
          </div>

        </div>

        <button className="bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 rounded-full text-white font-semibold hover:scale-105 duration-300">
          View
        </button>

      </div>

    </motion.div>
  );
};

export default RatingCard;