import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";
import { RiScrollToBottomLine } from "react-icons/ri";
import Countdown from "react-countdown";
import "swiper/css";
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
    <section className="relative w-full h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 6000 }}
        navigation
        loop
        className="w-full h-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-screen w-full bg-cover bg-center relative flex items-center justify-center"
              style={{ backgroundImage: `url(${banner.img})` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1e1b4b]/80 via-[#312e81]/80 to-[#1e1b4b]/80 z-10" />

              {/* Content Box */}
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative z-20 mx-4 px-6 py-8 md:p-10 bg-indigo-900/90 rounded-xl text-center max-w-xl shadow-xl backdrop-blur-md"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-3">
                  {banner.title}
                </h2>
                <p className="text-base md:text-lg text-gray-200 mb-4">
                  {banner.description}
                </p>

                <div className="flex justify-center items-center gap-2 text-sm text-gray-300 mb-2">
                  <FaCalendarAlt className="text-orange-300" />
                  <span>{new Date(banner.date).toLocaleString()}</span>
                </div>

                <div className="text-sm text-orange-300 font-medium">
                  Starts in: <Countdown date={new Date(banner.date)} />
                </div>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Swiper arrows color */}
      <style>
        {`
          .swiper-button-next, .swiper-button-prev {
            color: #f97316;
            transition: transform 0.3s ease;
          }
          .swiper-button-next:hover, .swiper-button-prev:hover {
            transform: scale(1.2);
          }
        `}
      </style>

      {/* Scroll Icon */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 text-orange-400"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <RiScrollToBottomLine size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;
