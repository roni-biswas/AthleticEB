import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaRunning } from "react-icons/fa";
import Countdown from "react-countdown";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import banner1 from "../../assets/banner1.jpg";
import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.jpg";

const banners = [
  {
    img: banner1,
    title: "City Marathon 2025",
    date: "2025-07-20T09:00:00",
    description: "Join the biggest city marathon and race through the skyline!",
  },
  {
    img: banner2,
    title: "Extreme Trail Run",
    date: "2025-08-12T07:00:00",
    description: "Conquer the wild trails and push your limits!",
  },
  {
    img: banner3,
    title: "Beach Sprint Challenge",
    date: "2025-09-05T15:00:00",
    description: "Run on the golden sands and feel the ocean breeze.",
  },
];

const Hero = () => {
  return (
    <section className="bg-gray-950 text-white h-screen w-full overflow-hidden relative">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 6000 }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full h-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-screen w-full bg-cover bg-center flex items-center justify-center relative"
              style={{ backgroundImage: `url(${banner.img})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 backdrop-blur-xs bg-gray-900/60 z-10" />

              {/* Content */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute z-20 bg-gray-900 bg-opacity-70 p-6 md:p-10 rounded-xl text-center max-w-xl mx-4 space-y-4 shadow-xl"
              >
                <h2 className="text-3xl md:text-5xl font-bold text-orange-500">
                  {banner.title}
                </h2>
                <p className="text-base md:text-lg text-gray-200">
                  {banner.description}
                </p>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
                  <FaCalendarAlt className="text-orange-400" />
                  <span>{new Date(banner.date).toLocaleString()}</span>
                </div>

                <div className="text-sm text-orange-300">
                  Starts in: <Countdown date={new Date(banner.date)} />
                </div>

                <button className="btn bg-orange-500 text-white font-semibold border-0 hover:bg-orange-600 transition-all hover:scale-105 mt-4 px-6 py-2 rounded-md shadow-md flex items-center gap-2">
                  <FaRunning />
                  Book Now
                </button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Swiper arrows style */}
      <style>
        {`
          .swiper-button-next, .swiper-button-prev {
            color: #f97316; /* orange-500 */
            transition: transform 0.3s ease;
          }
          .swiper-button-next:hover, .swiper-button-prev:hover {
            transform: scale(1.2);
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
