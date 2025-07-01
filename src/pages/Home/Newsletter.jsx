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
    <section className="bg-gradient-to-br from-orange-500 via-orange-400 to-orange-600 dark:from-orange-600 dark:via-orange-500 dark:to-orange-700 py-16 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Stay Updated with Our Events
        </motion.h2>
        <p className="text-sm md:text-base text-white/90 mb-8">
          Subscribe to our newsletter and never miss a beat.
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-lg text-white font-semibold"
          >
            🎉 Thanks for subscribing!
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto"
          >
            <div className="relative w-full sm:w-2/3">
              <FaEnvelope className="absolute top-3 left-3 text-orange-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            <button
              type="submit"
              className="bg-white text-orange-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition-all"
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
