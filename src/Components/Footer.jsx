import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-gray-300">
      {/* Background */}
      <div className="absolute -top-24 left-0 h-72 w-72 rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[160px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              <span className="text-blue-500">Dwell</span>ing
            </h2>

            <p className="mt-6 leading-7">
              Discover premium homes, apartments, villas and commercial
              properties across India.
            </p>

            <div className="mt-8 flex gap-4">
              {[
                FaFacebookF,
                FaInstagram,
                FaLinkedinIn,
                FaTwitter,
              ].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-blue-600"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3">
              {[
                "Home",
                "Properties",
                "About",
                "Agents",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-cyan-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Property Types
            </h3>

            <ul className="mt-6 space-y-3">
              {[
                "Luxury Villas",
                "Apartments",
                "Penthouses",
                "Commercial",
                "Office Spaces",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-cyan-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex items-center gap-3">
                <MapPin className="text-cyan-400" />
                <span>Hyderabad, Telangana</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-cyan-400" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-cyan-400" />
                <span>info@dwelling.com</span>
              </div>

            </div>

            <div className="mt-8">
              <p className="mb-3 font-semibold text-white">
                Newsletter
              </p>

              <div className="flex flex-col gap-3">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 outline-none"
                />

                <button className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white">
                  Subscribe
                </button>

              </div>
            </div>

          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row justify-between items-center">

          <p>
            © {new Date().getFullYear()} Dwelling. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>

        </div>

      </div>

      <button
        onClick={scrollTop}
        className="fixed bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl transition hover:scale-110"
      >
        <ArrowUp size={20} />
      </button>

    </footer>
  );
};

export default Footer;
