import React from "react";
import { motion } from "framer-motion";
import {
  FaRunning,
  FaBiking,
  FaSwimmer,
  FaHiking,
  FaDumbbell,
  FaFutbol,
} from "react-icons/fa";

const sports = [
  { name: "Running", icon: FaRunning },
  { name: "Cycling", icon: FaBiking },
  { name: "Swimming", icon: FaSwimmer },
  { name: "Hiking", icon: FaHiking },
  { name: "Fitness", icon: FaDumbbell },
  { name: "Football", icon: FaFutbol },
];

const PopularSports = () => (
  <section className="bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 py-16 text-white transition-colors duration-500">
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 drop-shadow-md">
        Popular Sports
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {sports.map((sport, i) => {
          const Icon = sport.icon;
          return (
            <motion.div
              key={sport.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:shadow-xl hover:shadow-orange-300/30 transition-transform hover:scale-105 group"
            >
              <motion.div
                whileHover={{ rotate: 12 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex justify-center"
              >
                <Icon className="text-3xl text-orange-300 group-hover:text-white transition-colors duration-300" />
              </motion.div>
              <p className="mt-3 text-sm font-semibold">{sport.name}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default PopularSports;
