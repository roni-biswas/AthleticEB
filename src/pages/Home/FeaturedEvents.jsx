import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import Countdown from "react-countdown";
import { Fade } from "react-awesome-reveal";
import Loading from "../../components/Loading";

const isComingSoon = (date) => {
  const daysLeft = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
  return daysLeft <= 15 && daysLeft >= 0;
};

const FeaturedEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BASE_URL}/featured-events`
        );
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Failed to fetch featured events", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] text-white py-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-400 mb-12 drop-shadow">
          Featured Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <Fade cascade damping={0.1}>
            {loading ? (
              <Loading />
            ) : (
              events.map((event, i) => (
                <motion.div
                  key={event._id || event.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="flex flex-col justify-between bg-indigo-900 p-6 rounded-xl shadow-md hover:shadow-orange-300/30 transition-all duration-300 relative"
                >
                  {isComingSoon(event.eventDate) && (
                    <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full animate-pulse z-10">
                      Coming Soon
                    </span>
                  )}

                  <div className="mb-4 text-left">
                    <h3 className="text-xl font-semibold text-orange-300 mb-2">
                      {event.eventName}
                    </h3>
                    <div className="flex items-center text-sm text-gray-300 mb-1">
                      <FaCalendarAlt className="mr-2 text-orange-400" />
                      {new Date(event.eventDate).toLocaleDateString("en-GB")}
                    </div>
                    <div className="flex items-center text-sm text-gray-300 mb-3">
                      <FaMapMarkerAlt className="mr-2 text-orange-400" />
                      {event.location}
                    </div>
                    <div className="text-sm text-gray-400">
                      <span className="font-semibold text-orange-300">
                        Starts In:{" "}
                      </span>
                      <Countdown date={new Date(event.eventDate)} />
                    </div>
                  </div>

                  <Link
                    to={`/eventDetails/${event._id || event.id}`}
                    className="mt-auto block w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-md font-medium transition-transform hover:scale-105 text-center"
                  >
                    View Details
                  </Link>
                </motion.div>
              ))
            )}
          </Fade>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14"
        >
          <Link
            to="/all-events"
            className="inline-block border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2 rounded-md font-medium transition-all duration-300 hover:scale-105"
          >
            See All Events
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
