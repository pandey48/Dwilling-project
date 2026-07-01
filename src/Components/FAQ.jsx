import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Are all properties verified?",
    answer:
      "Yes. Every property listed on our platform goes through a verification process to ensure authenticity, legal compliance, and accurate information.",
  },
  {
    question: "Can I schedule a property visit online?",
    answer:
      "Absolutely! You can schedule a site visit directly from the property page or contact one of our expert agents to arrange a convenient time.",
  },
  {
    question: "Do you provide home loan assistance?",
    answer:
      "Yes. We work with leading banks and financial institutions to help you get the best home loan offers with minimal paperwork.",
  },
  {
    question: "Are there any hidden charges?",
    answer:
      "No. We believe in complete transparency. All pricing, taxes, and applicable charges are clearly communicated before you proceed.",
  },
  {
    question: "Can I buy commercial properties?",
    answer:
      "Yes. Along with residential homes, we offer offices, retail spaces, commercial buildings, and investment properties.",
  },
  {
    question: "How do I contact your agents?",
    answer:
      "You can contact our agents via phone, email, or by filling out the contact form available on our website.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 pb-24 pt-28 lg:pb-32 lg:pt-36"
    >
      {/* Background Blur */}
      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-blue-600">
            <HelpCircle size={16} />
            FAQs
          </span>

          <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-500">
            Everything you need to know before buying your dream property.
          </p>
        </motion.div>

        {/* FAQ List */}

        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => {
            const open = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/40
                  bg-white/70
                  backdrop-blur-xl
                  shadow-lg
                "
              >
                <button
                  onClick={() => toggle(index)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    px-6
                    py-6
                    text-left
                  "
                >
                  <span className="pr-4 text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{
                      rotate: open ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <ChevronDown
                      size={24}
                      className="text-blue-600"
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-gray-200 px-6 py-6">
                        <p className="leading-8 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Card */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
            mt-16
            rounded-3xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            p-8
            text-center
            text-white
            shadow-2xl
          "
        >
          <h3 className="text-2xl font-bold">
            Still Have Questions?
          </h3>

          <p className="mt-4 text-blue-100">
            Our real estate experts are available 24/7 to help you choose the
            perfect property.
          </p>

          <button
            className="
              mt-8
              rounded-full
              bg-white
              px-8
              py-4
              font-semibold
              text-blue-600
              transition
              hover:scale-105
            "
          >
            Contact Our Team
          </button>
        </motion.div>
      </div>
    </section>
  );
}
