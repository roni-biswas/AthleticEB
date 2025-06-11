import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import Countdown from "react-countdown";
import { Fade } from "react-awesome-reveal";

// Dummy Events
const events = [
  {
    id: 1,
    name: "City Marathon",
    date: "2025-07-20T09:00:00",
    location: "New York City",
  },
  {
    id: 2,
    name: "Beach Sprint",
    date: "2025-07-25T14:00:00",
    location: "Santa Monica",
  },
  {
    id: 3,
    name: "Trail Adventure Run",
    date: "2025-08-10T07:30:00",
    location: "Colorado Rockies",
  },
  {
    id: 4,
    name: "Sunset Jog",
    date: "2025-08-18T18:00:00",
    location: "Miami Beach",
  },
  {
    id: 5,
    name: "Night Run Fiesta",
    date: "2025-09-01T20:00:00",
    location: "Las Vegas Strip",
  },
  {
    id: 6,
    name: "City CrossFit Challenge",
    date: "2025-09-10T10:00:00",
    location: "Los Angeles",
  },
];

// Sort by date
const sortedEvents = [...events].sort(
  (a, b) => new Date(a.date) - new Date(b.date)
);

// Badge if event is within 15 days
const isComingSoon = (date) => {
  const daysLeft = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
  return daysLeft <= 15 && daysLeft >= 0;
};

const FeaturedEvents = () => {
  return (
    <section className="bg-gray-950 text-white py-16">
      <div className="max-w-screen-7xl mx-auto text-center px-4 md:px-12 lg:px-16 xl:px-24">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-10">
          Featured Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <Fade cascade damping={0.1}>
            {sortedEvents.slice(0, 6).map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-orange-500/30 transition-all duration-300"
              >
                {/* Badge */}
                {isComingSoon(event.date) && (
                  <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full animate-pulse z-10">
                    Coming Soon
                  </span>
                )}

                <h3 className="text-xl font-semibold text-orange-400 mb-2">
                  {event.name}
                </h3>

                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <FaCalendarAlt className="mr-2 text-orange-500" />
                  {new Date(event.date).toLocaleString()}
                </div>

                <div className="flex items-center text-sm text-gray-300 mb-3">
                  <FaMapMarkerAlt className="mr-2 text-orange-500" />
                  {event.location}
                </div>

                <div className="text-sm text-gray-400 mb-4">
                  <span className="font-semibold text-orange-300">
                    Starts In:{" "}
                  </span>
                  <Countdown date={new Date(event.date)} />
                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="btn btn-sm bg-orange-500 hover:bg-orange-600 text-white font-medium transition-transform hover:scale-105"
                >
                  View Details
                </Link>
              </motion.div>
            ))}
          </Fade>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12"
        >
          <Link
            to="/all-events"
            className="btn btn-wide bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition-all hover:scale-105 duration-300"
          >
            See All Events
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
