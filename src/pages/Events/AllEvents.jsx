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
  const [sortKey, setSortKey] = useState("dateAsc");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 6;

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/events`)
      .then((res) => {
        setEvents(res.data);
        setFilteredEvents(res.data);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    const filt = events.filter(
      ({ eventName = "", location = "" }) =>
        eventName.toLowerCase().includes(lower) ||
        location.toLowerCase().includes(lower)
    );
    setFilteredEvents(filt);
    setCurrentPage(1);
  }, [searchTerm, events]);

  useEffect(() => {
    const sorted = [...filteredEvents].sort((a, b) => {
      if (sortKey === "dateAsc")
        return new Date(a.eventDate) - new Date(b.eventDate);
      if (sortKey === "dateDesc")
        return new Date(b.eventDate) - new Date(a.eventDate);
      if (sortKey === "nameAsc") return a.eventName.localeCompare(b.eventName);
      if (sortKey === "nameDesc") return b.eventName.localeCompare(a.eventName);
      return 0;
    });
    setFilteredEvents(sorted);
  }, [sortKey, events]);

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(start, start + itemsPerPage);
  }, [filteredEvents, currentPage]);

  const debounced = useMemo(() => debounce((v) => setSearchTerm(v), 300), []);
  const handleSearch = (e) => {
    setSearch(e.target.value);
    debounced(e.target.value);
  };

  const highlight = (text, q) => {
    if (!text || !q) return text;
    const regex = new RegExp(`(${q})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === q.toLowerCase() ? (
        <span key={i} className="bg-orange-500 text-white px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  if (isLoading || loading) return <Loading />;

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] py-20 px-4 md:px-12 lg:px-16 xl:px-24 text-white pt-28">
      <motion.div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <h2 className="text-4xl font-bold text-orange-400">All Events</h2>

        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
          <div className="flex-1 md:flex-none relative max-w-sm">
            <input
              type="text"
              placeholder="Search by event or location..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-indigo-800 text-white placeholder-gray-300 border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <FaSearch className="absolute top-2.5 left-3 text-orange-400" />
          </div>

          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            className="px-4 py-2 rounded-lg bg-indigo-800 text-orange-400 border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="dateAsc">Date ↑</option>
            <option value="dateDesc">Date ↓</option>
            <option value="nameAsc">Name A→Z</option>
            <option value="nameDesc">Name Z→A</option>
          </select>

          <button
            onClick={() =>
              setViewMode((v) => (v === "card" ? "table" : "card"))
            }
            className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg transition hover:bg-orange-500 hover:text-white"
          >
            {viewMode === "card" ? (
              <>
                <FaTable className="inline mr-2" /> Table View
              </>
            ) : (
              <>
                <FaThLarge className="inline mr-2" /> Card View
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Card View */}
      {viewMode === "card" ? (
        paginated.length > 0 ? (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((e, i) => (
              <motion.div
                key={e._id}
                whileHover={{ scale: 1.03 }}
                className="flex flex-col justify-between bg-indigo-900 text-white shadow-lg rounded-2xl p-6 border border-indigo-700 hover:shadow-orange-400/20"
              >
                <div>
                  <img
                    src={e.image}
                    alt={e.eventName}
                    className="w-full h-44 object-cover rounded-xl mb-5"
                  />
                  <h3 className="text-xl font-semibold text-orange-400">
                    {highlight(e.eventName, searchTerm)}
                  </h3>
                  <p className="flex items-center text-sm mt-3 text-gray-300">
                    <FaCalendarAlt className="mr-2 text-orange-400" />{" "}
                    {e.eventDate}
                  </p>
                  <p className="flex items-center text-sm text-gray-300">
                    <FaMapMarkerAlt className="mr-2 text-orange-400" />{" "}
                    {highlight(e.location, searchTerm)}
                  </p>
                  <p className="flex items-center text-sm text-gray-300">
                    <FaUser className="mr-2 text-orange-400" /> {e.creatorName}
                  </p>
                </div>

                <Link
                  to={`/eventDetails/${e._id}`}
                  className="block mt-5 bg-orange-500 text-white py-2 rounded-lg text-center hover:bg-orange-600 transition"
                >
                  View Details
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-300 mt-12">
            No events found matching{" "}
            <span className="font-semibold">"{searchTerm}"</span>
          </p>
        )
      ) : // Table View
      paginated.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-indigo-900 text-white border border-indigo-700 rounded-xl overflow-hidden">
            <thead className="bg-indigo-800 text-orange-400">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3 text-left">Event</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Creator</th>
                <th className="p-3 text-left">Location</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((e, i) => (
                <tr key={e._id} className="hover:bg-indigo-800 transition">
                  <td className="p-2 text-center">
                    {(currentPage - 1) * itemsPerPage + i + 1}
                  </td>
                  <td className="p-2">{highlight(e.eventName, searchTerm)}</td>
                  <td className="p-2">{e.eventDate}</td>
                  <td className="p-2">{e.creatorName}</td>
                  <td className="p-2">{highlight(e.location, searchTerm)}</td>
                  <td className="p-2 text-center">
                    <Link
                      to={`/eventDetails/${e._id}`}
                      className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 transition"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-300 mt-12">
          No events found matching{" "}
          <span className="font-semibold">"{searchTerm}"</span>
        </p>
      )}

      {/* Pagination */}
      {filteredEvents.length > itemsPerPage && (
        <div className="flex justify-center mt-10 flex-wrap gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-4 py-2 rounded-lg bg-indigo-700 text-orange-300 disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === i + 1
                  ? "bg-orange-500 text-white"
                  : "bg-indigo-700 text-orange-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="px-4 py-2 rounded-lg bg-indigo-700 text-orange-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default AllEvents;
