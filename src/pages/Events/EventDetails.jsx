import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaUserAlt,
  FaEnvelope,
  FaMapMarkedAlt,
  FaArrowLeft,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const EventDetails = () => {
  const event = useLoaderData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    _id,
    eventName,
    eventType,
    eventDate,
    description,
    creatorName,
    image,
  } = event || {};

  const handleBooking = async (e) => {
    e.preventDefault();

    const bookingData = {
      eventId: _id,
      eventName,
      eventDate,
      participantName: user?.displayName,
      participantEmail: user?.email,
      user_email: user?.email,
    };

    try {
      const checkRes = await fetch(
        `${import.meta.env.VITE_BASE_URL}/bookings/check?eventId=${_id}&email=${
          user?.email
        }`
      );
      const alreadyBooked = await checkRes.json();

      if (alreadyBooked?.booked) {
        return Swal.fire(
          "Already Booked!",
          "You have already booked this event.",
          "info"
        );
      }

      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const result = await res.json();

      if (result.insertedId || result.acknowledged) {
        Swal.fire("Success!", "Event successfully booked!", "success");
        navigate("/myBookings");
      } else {
        Swal.fire("Error", "Booking failed. Try again later.", "error");
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Something went wrong!", "error");
    }
  };

  return (
    <section className="min-h-screen px-4 py-28 bg-white dark:bg-gray-900 text-base-content transition-colors duration-300 flex justify-center items-start">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-5xl w-full p-6 lg:p-10 text-gray-800 dark:text-gray-100"
      >
        {/* Step Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-orange-600 dark:text-orange-400 mb-6 hover:underline"
          aria-label="Go Back"
        >
          <FaArrowLeft /> Back
        </button>

        {/* Image & Title */}
        <div className="flex flex-col lg:flex-row gap-10">
          <img
            src={image}
            alt="Event"
            className="w-full lg:w-1/2 h-80 object-cover rounded-xl shadow-md"
          />

          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {eventName}
            </h2>
            <p className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <FaMapMarkedAlt className="text-orange-500" />
              Type: <span className="font-semibold">{eventType}</span>
            </p>
            <p className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <FaCalendarAlt className="text-orange-500" />
              Date: <span className="font-semibold">{eventDate}</span>
            </p>
            <p className="text-gray-700 dark:text-gray-300">{description}</p>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Created by:{" "}
              <span className="font-medium text-gray-800 dark:text-white">
                {creatorName}
              </span>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleBooking}
          className="mt-10 bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-4">
            Participant Info
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control md:flex items-center gap-2">
              <label className="label text-gray-600 dark:text-gray-300 flex items-center gap-2">
                <FaUserAlt /> Name
              </label>
              <input
                type="text"
                name="participantName"
                defaultValue={user?.displayName}
                required
                disabled
                readOnly
                className="input input-bordered w-full bg-white dark:bg-gray-800 text-black dark:text-white"
              />
            </div>
            <div className="form-control md:flex items-center gap-2">
              <label className="label text-gray-600 dark:text-gray-300 flex items-center gap-2">
                <FaEnvelope /> Email
              </label>
              <input
                type="email"
                name="participantEmail"
                defaultValue={user?.email}
                disabled
                required
                readOnly
                className="input input-bordered w-full bg-white dark:bg-gray-800 text-black dark:text-white"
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
