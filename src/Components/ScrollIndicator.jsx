import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const ScrollIndicator = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById("featured-properties");

    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.div
      onClick={scrollToNext}
      className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        z-50
        flex
        flex-col
        items-center
        cursor-pointer
        group
      "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      {/* Mouse */}

      <div
        className="
          w-8
          h-14
          border-2
          border-white
          rounded-full
          flex
          justify-center
          relative
        "
      >
        <motion.div
          animate={{
            y: [0, 16, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="
            w-2
            h-2
            rounded-full
            bg-white
            mt-2
          "
        />
      </div>

      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.4,
        }}
      >
        <ChevronDown
          className="mt-3 text-white group-hover:text-blue-400 transition"
          size={28}
        />
      </motion.div>

      <p
        className="
          text-white
          text-sm
          tracking-[3px]
          uppercase
          mt-2
          group-hover:text-blue-400
          transition
        "
      >
        Scroll Down
      </p>
    </motion.div>
  );
};

export default ScrollIndicator;