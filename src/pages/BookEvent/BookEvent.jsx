import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaTable,
  FaThLarge,
  FaEye,
} from "react-icons/fa";
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import Loading from "../../components/Loading";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const BookEvent = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [viewMode, setViewMode] = useState("card");
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchMyEventBookings = async () => {
      try {
        const res = await axiosSecure.get("/bookings-for-my-events", {
          params: { email: user?.email },
        });
        setBookings(res.data || []);
      } catch (err) {
        console.error("Error fetching my event bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchMyEventBookings();
    }
  }, [user?.email, axiosSecure]);

  const toggleView = () => {
    setViewMode((prev) => (prev === "card" ? "table" : "card"));
  };

  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 py-28 px-4 md:px-12 lg:px-16 xl:px-24 transition-colors">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <h2 className="text-4xl font-bold text-orange-500 dark:text-orange-400">
          My Event Bookings
        </h2>
        {bookings.length > 0 && (
          <button
            onClick={toggleView}
            className="btn btn-sm btn-outline border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
          >
            {viewMode === "card" ? (
              <>
                <FaThLarge className="mr-2" /> Card View
              </>
            ) : (
              <>
                <FaTable className="mr-2" /> Table View
              </>
            )}
          </button>
        )}
      </motion.div>

      {loading ? (
        <Loading />
      ) : bookings.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-red-500 text-xl font-semibold"
        >
          This page is not applicable to you — it's for event creators to view
          bookings made by others.
        </motion.p>
      ) : viewMode === "card" ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto"
        >
          <table className="table table-zebra text-gray-700 border border-gray-200 dark:border-gray-700">
            <thead className="bg-gray-100 text-orange-600 dark:text-orange-400">
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Event Type</th>
                <th>Event Date</th>
                <th>Booked By</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr
                  key={booking._id}
                  className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <td>{index + 1}</td>
                  <td className="font-semibold text-orange-600 dark:text-orange-300">
                    {booking.eventName}
                  </td>
                  <td>{booking.eventType}</td>
                  <td>{booking.eventDate}</td>
                  <td>{booking.participantName}</td>
                  <td>{booking.location || "N/A"}</td>
                  <td>
                    <Link
                      to={`/eventDetails/${booking.eventId}`}
                      className="text-sm px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all inline-flex items-center"
                    >
                      <FaEye className="mr-1" /> View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {bookings.map((booking) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.03 }}
                className="bg-base-100 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-gray-700 relative transition-transform hover:shadow-2xl hover:border-orange-400"
              >
                <Link
                  to={`/eventDetails/${booking.eventId}`}
                  className="absolute top-3 right-3 text-blue-600 hover:text-blue-500 transition-colors"
                  title="View Details"
                >
                  <FaEye size={20} />
                </Link>
                <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-3">
                  {booking.eventName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCalendarAlt className="text-orange-500" />
                  {booking.eventDate}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaUser className="text-orange-500" />
                  {booking.participantName}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-orange-500" />
                  {booking.location || "N/A"}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};

export default BookEvent;
