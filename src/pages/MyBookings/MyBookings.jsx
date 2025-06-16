import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaTable,
  FaThLarge,
  FaTrash,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import Swal from "sweetalert2";
import Loading from "../../components/Loading";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [viewMode, setViewMode] = useState("card");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosSecure.get("/bookings", {
          params: { email: user.email },
        });
        setBookings(res.data);
      } catch (err) {
        console.error("Failed to load bookings", err);
      }
    };

    if (user?.email) fetchBookings();
  }, [user?.email, axiosSecure]);

  const toggleView = () => {
    setViewMode((prev) => (prev === "card" ? "table" : "card"));
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, cancel it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.delete(
            `${import.meta.env.VITE_BASE_URL}/bookings/${id}`
          );
          if (res.data.deletedCount > 0) {
            setBookings((prev) => prev.filter((b) => b._id !== id));
            Swal.fire(
              "Cancelled!",
              "Your booking has been cancelled.",
              "success"
            );
          }
        } catch (err) {
          if (err) Swal.fire("Error!", "Failed to cancel booking.", "error");
        }
      }
    });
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
          My Bookings
        </h2>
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
      </motion.div>

      {bookings.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-500 dark:text-gray-400 text-lg"
        >
          You haven’t booked any events yet.
        </motion.p>
      ) : viewMode === "card" ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto"
        >
          <table className="table table-zebra text-gray-700  border border-gray-200 dark:border-gray-700">
            <thead className="bg-gray-100  text-orange-600 dark:text-orange-400">
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Event Type</th>
                <th>Event Date</th>
                <th>Creator Name</th>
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
                  <td>{booking.creatorName}</td>
                  <td>{booking.location || "N/A"}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(booking._id)}
                      className="text-sm px-3 py-1 rounded-lg bg-red-500 hover:bg-red-400 text-white transition-all"
                    >
                      <FaTrash className="inline mr-1" /> Cancel
                    </button>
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
                <button
                  onClick={() => handleDelete(booking._id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-400 transition-colors"
                  title="Cancel Booking"
                >
                  <FaTrash />
                </button>
                <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-3">
                  {booking.eventName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCalendarAlt className="text-orange-500" />
                  {booking.eventDate}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaUser className="text-orange-500" />
                  {booking.creatorName}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-orange-500" />
                  {booking.location || "N/A"}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-4">
                  {booking.description}
                </p>
                <div className="mt-4 overflow-hidden rounded-xl">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    src={booking.image}
                    alt="event"
                    className="w-full h-40 object-cover border border-gray-300 dark:border-gray-800 rounded-xl transition-transform"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};

export default MyBookings;
