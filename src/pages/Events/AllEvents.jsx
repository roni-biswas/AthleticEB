import { useState } from "react";
import {
  FaSearch,
  FaThLarge,
  FaTable,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";
import { motion } from "framer-motion";

const dummyEvents = [
  {
    id: 1,
    eventName: "Summer Marathon",
    eventDate: "2025-07-12",
    location: "Dhaka, Bangladesh",
    creator: "Roni Biswas",
    image: "https://source.unsplash.com/featured/?marathon",
  },
  {
    id: 2,
    eventName: "Beach Volleyball",
    eventDate: "2025-07-20",
    location: "Cox's Bazar",
    creator: "Salma Khatun",
    image: "https://source.unsplash.com/featured/?volleyball",
  },
  {
    id: 3,
    eventName: "Urban Cycling Race",
    eventDate: "2025-08-05",
    location: "Chattogram",
    creator: "Arif Rahman",
    image: "https://source.unsplash.com/featured/?cycling",
  },
];

const AllEvents = () => {
  const [viewMode, setViewMode] = useState("card");

  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 py-28 px-4 md:px-12 lg:px-16 xl:px-24 transition-colors">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8"
      >
        <h2 className="text-4xl font-bold text-orange-600 dark:text-orange-400">
          All Events
        </h2>

        <div className="flex gap-2 items-center w-full md:w-auto">
          {/* Search Field */}
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search events..."
              className="input input-bordered w-full pl-10 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            <FaSearch className="absolute top-3 left-3 text-gray-400" />
          </div>

          {/* Toggle Button */}
          <button
            onClick={() =>
              setViewMode((prev) => (prev === "card" ? "table" : "card"))
            }
            className="btn btn-sm btn-outline border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
          >
            {viewMode === "card" ? (
              <>
                <FaTable className="mr-2" /> Table View
              </>
            ) : (
              <>
                <FaThLarge className="mr-2" /> Card View
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Card View */}
      {viewMode === "card" ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {dummyEvents.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ scale: 1.02 }}
              className="bg-base-100 shadow-lg rounded-2xl p-6 border border-gray-200 dark:border-gray-700 transition-transform"
            >
              <img
                src={event.image}
                alt={event.eventName}
                className="w-full h-40 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
                {event.eventName}
              </h3>
              <p className="flex items-center text-sm mt-2 text-gray-600 dark:text-gray-400">
                <FaCalendarAlt className="mr-2 text-orange-500" />
                {event.eventDate}
              </p>
              <p className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <FaMapMarkerAlt className="mr-2 text-orange-500" />
                {event.location}
              </p>
              <p className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <FaUser className="mr-2 text-orange-500" />
                {event.creator}
              </p>
              <div className="mt-4">
                <button className="btn btn-sm bg-orange-500 text-white hover:bg-orange-600 w-full">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        // Table View
        <div className="overflow-x-auto">
          <table className="table table-zebra border border-gray-200 dark:border-gray-700 text-gray-700">
            <thead className="bg-gray-100 text-orange-600 dark:text-orange-400">
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Date</th>
                <th>Location</th>
                <th>Creator</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {dummyEvents.map((event, index) => (
                <tr
                  key={event.id}
                  className="hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <td>{index + 1}</td>
                  <td className="font-medium">{event.eventName}</td>
                  <td>{event.eventDate}</td>
                  <td>{event.location}</td>
                  <td>{event.creator}</td>
                  <td>
                    <button className="btn btn-xs bg-orange-500 text-white hover:bg-orange-600">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default AllEvents;
