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
  { name: "Running", icon: <FaRunning className="text-orange-500 text-3xl" /> },
  { name: "Cycling", icon: <FaBiking className="text-orange-500 text-3xl" /> },
  {
    name: "Swimming",
    icon: <FaSwimmer className="text-orange-500 text-3xl" />,
  },
  { name: "Hiking", icon: <FaHiking className="text-orange-500 text-3xl" /> },
  {
    name: "Fitness",
    icon: <FaDumbbell className="text-orange-500 text-3xl" />,
  },
  { name: "Football", icon: <FaFutbol className="text-orange-500 text-3xl" /> },
];

const PopularSports = () => (
  <section className="bg-gray-950 py-16 text-white">
    <div className="max-w-screen-7xl mx-auto text-center px-4 md:px-12 lg:px-16 xl:px-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-orange-500">
        Popular Sports
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {sports.map((sport, i) => (
          <motion.div
            key={sport.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-gray-800 p-4 rounded-xl shadow-md hover:scale-105 transition-transform"
          >
            {sport.icon}
            <p className="mt-2 text-sm font-semibold">{sport.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PopularSports;
