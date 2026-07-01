import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    {
      name: "Home",
      href: "#hero",
    },
    {
      name: "Properties",
      href: "#featured-properties",
    },
    {
      name: "Why Us",
      href: "#why-us",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
        scroll
          ? "bg-white/90 backdrop-blur-xl shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between">

          {/* Logo */}

          <a
            href="#hero"
            className="text-2xl md:text-3xl font-bold tracking-wide"
          >
            <span className="text-blue-600">Dwell</span>

            <span className={scroll ? "text-gray-900" : "text-white"}>
              ing
            </span>
          </a>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-10">

            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`relative font-medium transition duration-300 ${
                  scroll
                    ? "text-gray-700 hover:text-blue-600"
                    : "text-white hover:text-cyan-300"
                }`}
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-cyan-500 transition-all duration-300 hover:w-full"></span>

              </a>
            ))}

          </nav>

          {/* Desktop Button */}

          <div className="hidden lg:block">

            <button
              className="
              rounded-full
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              px-7
              py-3
              text-white
              font-semibold
              shadow-xl
              hover:scale-105
              transition-all
              duration-300
              "
            >
              Get Started
            </button>

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden ${
              scroll ? "text-gray-800" : "text-white"
            }`}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: .3,
            }}
            className="
            lg:hidden
            bg-white
            shadow-2xl
            rounded-b-3xl
            "
          >

            <div className="flex flex-col px-6 py-8 space-y-6">

              {navLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="
                  text-lg
                  font-semibold
                  text-gray-700
                  hover:text-blue-600
                  transition
                  "
                >
                  {item.name}
                </a>

              ))}

              <button
                className="
                mt-2
                rounded-full
                bg-gradient-to-r
                from-blue-600
                to-cyan-500
                py-4
                text-white
                font-semibold
                shadow-lg
                hover:scale-105
                transition
                "
              >
                Get Started
              </button>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </header>
  );
};

export default Navbar;
