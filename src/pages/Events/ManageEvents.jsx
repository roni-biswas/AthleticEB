import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaTable,
  FaThLarge,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManageEvents = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [viewMode, setViewMode] = useState("card");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (!user?.email) return;

    const fetchEvents = async () => {
      try {
        const res = await axiosSecure.get("/my-events", {
          params: { email: user?.email },
        });
        setEvents(res.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, [user, axiosSecure]);

  const toggleView = () => {
    setViewMode((prev) => (prev === "card" ? "table" : "card"));
  };

  // delete event
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BASE_URL}/events/${id}`,
          {
            method: "DELETE",
          }
        );

        const data = await res.json();
        if (data.eventDelete?.deletedCount > 0) {
          // Filter out deleted event
          setEvents((prev) => prev.filter((event) => event._id !== id));

          Swal.fire("Deleted!", "Your event has been deleted.", "success");
        }
      } catch (error) {
        console.error("Delete error:", error);
        Swal.fire("Error!", "Failed to delete the event.", "error");
      }
    }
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
          Manage Events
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

      {events.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-500 dark:text-gray-400 text-lg"
        >
          No events available to manage.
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
                <th>Type</th>
                <th>Date</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, index) => (
                <tr
                  key={event._id}
                  className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <td>{index + 1}</td>
                  <td className="font-semibold text-orange-600 dark:text-orange-300">
                    {event.eventName}
                  </td>
                  <td>{event.eventType}</td>
                  <td>{event.eventDate}</td>
                  <td>{event.location || "N/A"}</td>
                  <td className="flex gap-2">
                    <Link
                      to={`/updateEvent/${event._id}`}
                      className="text-sm px-3 py-1 rounded-lg bg-blue-500 hover:bg-blue-400 text-white transition-all"
                    >
                      <FaEdit className="inline mr-1" /> Update
                    </Link>
                    <button
                      onClick={() => handleDelete(event._id)}
                      className="text-sm px-3 py-1 rounded-lg bg-red-500 hover:bg-red-400 text-white transition-all"
                    >
                      <FaTrash className="inline mr-1" /> Delete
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
            {events.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.03 }}
                className="bg-base-100 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-gray-700 relative transition-transform hover:shadow-2xl hover:border-orange-400"
              >
                <div className="absolute top-3 right-3 flex gap-2">
                  <Link
                    to={`/updateEvent/${event._id}`}
                    className="text-blue-500 hover:text-blue-400 transition-colors"
                    title="Update"
                  >
                    <FaEdit />
                  </Link>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="text-red-500 hover:text-red-400 transition-colors"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
                <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-3">
                  {event.eventName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCalendarAlt className="text-orange-500" />
                  {event.eventDate}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaUser className="text-orange-500" />
                  {event.creatorName}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-orange-500" />
                  {event.location || "N/A"}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-4">
                  {event.description}
                </p>
                <div className="mt-4 overflow-hidden rounded-xl">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    src={event.image}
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

export default ManageEvents;
