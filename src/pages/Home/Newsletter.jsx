import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setEmail("");
    }, 1000);
  };

  return (
    <section className="bg-[#1e293b] py-16 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4 text-[#FFD166]"
        >
          Stay Updated with Our Events
        </motion.h2>
        <p className="text-sm md:text-base text-gray-300 mb-8">
          Subscribe to our newsletter and never miss a beat.
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-lg text-[#FFD166] font-semibold"
          >
            🎉 Thanks for subscribing!
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto"
          >
            <div className="relative w-full sm:w-2/3">
              <FaEnvelope className="absolute top-3 left-3 text-[#FFD166]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFD166]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#FFD166] text-gray-900 font-semibold px-6 py-3 rounded-full shadow hover:bg-[#e6bb58] transition-all"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
