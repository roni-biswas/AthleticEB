import React from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Emily Johnson",
    quote:
      "This platform makes it incredibly easy to book events. Everything just works!",
    role: "Marathon Runner",
  },
  {
    name: "James Smith",
    quote: "Loved the user interface. Smooth booking and great communication.",
    role: "Cyclist",
  },
  {
    name: "Ayesha Khatun",
    quote:
      "As a fitness enthusiast, I’ve found so many great local events. Highly recommended!",
    role: "Fitness Coach",
  },
];

const Testimonials = () => (
  <section className="bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] py-16 text-white">
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-12">
        What Participants Say
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-indigo-900 text-left p-6 rounded-xl shadow-lg hover:shadow-orange-400/30 transition-all flex flex-col justify-between h-full"
          >
            <div className="space-y-4">
              <FaQuoteLeft className="text-orange-400 text-3xl" />
              <p className="italic leading-relaxed text-gray-200">
                "{t.quote}"
              </p>
            </div>
            <div className="pt-5 mt-6 border-t border-indigo-700">
              <p className="font-bold text-orange-300">{t.name}</p>
              <p className="text-sm text-gray-400">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
