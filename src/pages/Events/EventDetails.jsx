import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaUserAlt,
  FaEnvelope,
  FaMapMarkedAlt,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";

const EventDetails = ({ event }) => {
  const { user } = useAuth();

  // const {
  //   eventName,
  //   eventType,
  //   eventDate,
  //   description,
  //   creatorEmail,
  //   creatorName,
  //   image,
  // } = event || {};

  const handleBooking = (e) => {
    e.preventDefault();
    const form = e.target;
    const participantName = form.participantName.value;
    const participantEmail = form.participantEmail.value;

    const bookingData = {
      eventId: event._id,
      eventName,
      participantName,
      participantEmail,
    };

    console.log("Booking Submitted:", bookingData);
    // TODO: send to API
  };

  return (
    <section className="min-h-screen px-4 py-16 pt-28 bg-gray-900 text-white flex justify-center items-start">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-base-100 rounded-2xl shadow-2xl max-w-5xl w-full p-6 lg:p-10"
      >
        {/* Image & Title */}
        <div className="flex flex-col lg:flex-row gap-10">
          <img
            src={image}
            alt="Event"
            className="w-full lg:w-1/2 h-80 object-cover rounded-xl shadow-md"
          />

          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold text-orange-500">{eventName}</h2>
            <p className="flex items-center gap-2 text-gray-300">
              <FaMapMarkedAlt className="text-orange-400" /> Type:{" "}
              <span className="text-white font-semibold">{eventType}</span>
            </p>
            <p className="flex items-center gap-2 text-gray-300">
              <FaCalendarAlt className="text-orange-400" /> Date:{" "}
              <span className="text-white font-semibold">{eventDate}</span>
            </p>
            <p className="text-gray-400">{description}</p>
            <div className="text-sm mt-4 text-gray-400">
              Created by:{" "}
              <span className="text-white font-medium">{creatorName}</span> (
              <span className="text-orange-400">{creatorEmail}</span>)
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleBooking}
          className="mt-10 bg-gray-800 p-6 rounded-xl shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-orange-400 mb-4">
            Participant Info
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label text-gray-400">
                <FaUserAlt className="mr-2" /> Name
              </label>
              <input
                type="text"
                name="participantName"
                defaultValue={user?.displayName}
                required
                readOnly
                className="input input-bordered bg-gray-700 text-white"
              />
            </div>
            <div className="form-control">
              <label className="label text-gray-400">
                <FaEnvelope className="mr-2" /> Email
              </label>
              <input
                type="email"
                name="participantEmail"
                defaultValue={user?.email}
                required
                readOnly
                className="input input-bordered bg-gray-700 text-white"
              />
            </div>
          </div>

          <div className="mt-6">
            <button className="btn bg-orange-500 text-white w-full hover:bg-orange-600 transition-all duration-300">
              Book Now
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default EventDetails;
