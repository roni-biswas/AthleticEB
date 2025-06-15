import { useEffect, useMemo, useState } from "react";
import {
  FaSearch,
  FaThLarge,
  FaTable,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import debounce from "lodash.debounce";
import useAuth from "../../hooks/useAuth";
import Loading from "../../components/Loading";
import { Link } from "react-router";

const AllEvents = () => {
  const { loading } = useAuth();
  const [viewMode, setViewMode] = useState("card");
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredEvents.slice(start, end);
  }, [filteredEvents, currentPage]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/events`);
        setEvents(res.data);
        setFilteredEvents(res.data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const filtered = events.filter((event) => {
      const name = event?.eventName?.toLowerCase() || "";
      const location = event?.location?.toLowerCase() || "";
      return name.includes(lowerSearch) || location.includes(lowerSearch);
    });
    setFilteredEvents(filtered);
    setCurrentPage(1);
  }, [searchTerm, events]);

  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        setSearchTerm(value);
      }, 300),
    []
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    debouncedSearch(e.target.value);
  };

  const highlightMatch = (text, query) => {
    if (!text) return "";
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="bg-yellow-600 dark:bg-yellow-200 px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  if (isLoading || loading) {
    return <Loading />;
  }

  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 py-28 px-4 md:px-12 lg:px-16 xl:px-24 transition-colors">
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
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search by event or location..."
              value={search}
              onChange={handleSearchChange}
              className="input input-bordered w-full md:w-xs pl-10 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            <FaSearch className="absolute top-3 left-3 text-gray-400" />
          </div>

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

      {viewMode === "card" ? (
        paginatedEvents.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {paginatedEvents.map((event) => (
              <motion.div
                key={event._id || event.id}
                whileHover={{ scale: 1.02 }}
                className="bg-base-100 shadow-lg rounded-2xl p-6 border border-gray-200 dark:border-gray-700 transition-transform"
              >
                <img
                  src={event.image}
                  alt={event.eventName}
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
                <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
                  {highlightMatch(event.eventName, searchTerm)}
                </h3>
                <p className="flex items-center text-sm mt-2 text-gray-600 dark:text-gray-400">
                  <FaCalendarAlt className="mr-2 text-orange-500" />
                  {event.eventDate}
                </p>
                <p className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <FaMapMarkerAlt className="mr-2 text-orange-500" />
                  {highlightMatch(event.location, searchTerm)}
                </p>
                <p className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <FaUser className="mr-2 text-orange-500" />
                  {event.creatorName}
                </p>
                <div className="mt-4">
                  <Link
                    to={`/eventDetails/${event._id}`}
                    className="btn btn-sm bg-orange-500 text-white hover:bg-orange-600 w-full"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-12">
            No events found matching{" "}
            <span className="font-semibold">"{searchTerm}"</span>
          </div>
        )
      ) : paginatedEvents.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="table table-zebra border border-gray-200 dark:border-gray-700 text-gray-700">
            <thead className="bg-gray-100 text-orange-600 dark:text-orange-400">
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Date</th>
                <th>Creator Name</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEvents.map((event, index) => (
                <tr
                  key={event._id || event.id}
                  className="hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                  <td className="font-medium">
                    {highlightMatch(event.eventName, searchTerm)}
                  </td>
                  <td>{event.eventDate}</td>
                  <td>{event.creatorName}</td>
                  <td>{highlightMatch(event.location, searchTerm)}</td>
                  <td>
                    <Link
                      to={`/eventDetails/${event._id}`}
                      className="btn btn-xs bg-orange-500 text-white hover:bg-orange-600"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center text-gray-500 dark:text-gray-400 mt-12">
          No events found matching{" "}
          <span className="font-semibold">"{searchTerm}"</span>
        </div>
      )}

      {/* Pagination UI */}
      {filteredEvents.length > itemsPerPage && (
        <div className="flex justify-center mt-10">
          <div className="flex gap-2 flex-wrap items-center">
            <button
              className="btn btn-sm shadow-none px-4 bg-base-200 text-gray-700 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`btn btn-sm shadow-none px-4 border transition-colors duration-200 ${
                  currentPage === i + 1
                    ? "bg-orange-500 text-white border-orange-500 hover:bg-orange-600"
                    : "bg-base-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn btn-sm shadow-none px-4 bg-base-200 text-gray-700 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700"
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default AllEvents;
