import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaImage,
  FaTag,
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Lottie from "lottie-react";
import eventAnimation from "../../assets/animation/create-event.json";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import axios from "axios";

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCreate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const createNewEvent = Object.fromEntries(formData.entries());
    createNewEvent.creatorEmail = user?.email;
    createNewEvent.creatorName = user?.displayName;

    axios
      .post(`${import.meta.env.VITE_BASE_URL}/create-event`, createNewEvent)
      .then((data) => {
        if (data?.data?.insertedId) {
          Swal.fire({
            title: "Good job!",
            text: "Your event has been successfully created.",
            icon: "success",
          });
          navigate("/manageEvents");
        }
      });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-20 pt-40 text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-base-100 shadow-xl rounded-2xl p-8 max-w-6xl w-full flex flex-col lg:flex-row gap-10"
      >
        {/* Lottie Animation */}
        <div className="hidden lg:flex flex-1 justify-center">
          <Lottie animationData={eventAnimation} loop className="w-96 h-96" />
        </div>

        {/* Event Form */}
        <div className="flex-1 w-full">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
            Create New Event
          </h2>

          <form onSubmit={handleCreate} className="space-y-4">
            {/* Event Name */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaTag className="mr-2" /> Event Name
              </label>
              <input
                name="eventName"
                type="text"
                placeholder="Event Name"
                className="input input-bordered w-full bg-gray-800 text-white"
                required
              />
            </div>

            {/* Event Type */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaTag className="mr-2" /> Event Type
              </label>
              <select
                name="eventType"
                defaultValue=""
                className="select select-bordered w-full bg-gray-800 text-white"
                required
              >
                <option disabled value="">
                  Select Event Type
                </option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
                <option value="Swimming">Swimming</option>
                <option value="Sprinting">Sprinting</option>
                <option value="Long Jump">Long Jump</option>
                <option value="High Jump">High Jump</option>
                <option value="Badminton">Badminton</option>
                <option value="Hurdle Race">Hurdle Race</option>
              </select>
            </div>

            {/* Event Date */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaCalendarAlt className="mr-2" /> Event Date
              </label>
              <input
                name="eventDate"
                type="date"
                className="input input-bordered w-full bg-gray-800 text-white"
                required
              />
            </div>

            {/* Description */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaTag className="mr-2" /> Description
              </label>
              <textarea
                name="description"
                rows="3"
                placeholder="Event Description"
                className="textarea textarea-bordered w-full bg-gray-800 text-white"
                required
              ></textarea>
            </div>

            {/* Image URL */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaImage className="mr-2" /> Image URL
              </label>
              <input
                name="image"
                type="url"
                placeholder="https://example.com/image.jpg"
                className="input input-bordered w-full bg-gray-800 text-white"
                required
              />
            </div>
            {/* Location */}
            <div className="form-control">
              <label className="label text-gray-400">
                <FaMapMarkerAlt className="mr-2" /> Location
              </label>
              <input
                name="location"
                type="text"
                placeholder="Enter event location"
                className="input input-bordered w-full bg-gray-800 text-white"
                required
              />
            </div>

            {/* Pre-filled Creator Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label text-gray-400">
                  <FaUser className="mr-2" /> Creator Name
                </label>
                <input
                  type="text"
                  name="creatorName"
                  defaultValue={user?.displayName || ""}
                  readOnly
                  disabled
                  className="input input-bordered w-full  text-gray-300"
                />
              </div>
              <div className="form-control">
                <label className="label text-gray-400">
                  <FaEnvelope className="mr-2" /> Creator Email
                </label>
                <input
                  type="email"
                  name="creatorEmail"
                  defaultValue={user?.email || ""}
                  disabled
                  readOnly
                  className="input input-bordered w-full  text-gray-300"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-transform duration-300 w-full"
              >
                Create Event
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default CreateEvent;
