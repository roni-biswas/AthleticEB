import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] text-white py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start pt-28">
        {/* Left Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-indigo-900 bg-opacity-80 p-8 rounded-xl shadow-lg"
        >
          <h2 className="text-3xl font-bold text-orange-400 mb-6 text-center">
            Get in Touch
          </h2>

          {submitted ? (
            <p className="bg-orange-500 bg-opacity-20 p-4 rounded-md text-center">
              Thank you! We'll get back to you shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block mb-2 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-indigo-800 text-white border border-indigo-600 placeholder-gray-400 focus:ring-2 focus:ring-orange-400"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-indigo-800 text-white border border-indigo-600 placeholder-gray-400 focus:ring-2 focus:ring-orange-400"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg bg-indigo-800 text-white border border-indigo-600 placeholder-gray-400 focus:ring-2 focus:ring-orange-400"
                  placeholder="Write your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 transition-all text-white font-semibold py-2 rounded-lg"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>

        {/* Right Column: Info + Map */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Contact Info */}
          <div className="space-y-4 text-sm md:text-base">
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              Contact Info
            </h3>

            <div className="flex items-center space-x-3 text-gray-300">
              <FaEnvelope className="text-orange-400" />
              <span>hello@eventhub.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <FaPhone className="text-orange-400" />
              <span>+1 (123) 456-7890</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <FaMapMarkerAlt className="text-orange-400" />
              <span>123 Event St, New York, NY</span>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-xl font-semibold text-orange-300 mb-3">
              Follow Us
            </h4>
            <div className="flex space-x-4 text-orange-400 text-2xl">
              <a
                href="https://www.facebook.com"
                className="hover:text-orange-500 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.twitter.com"
                className="hover:text-orange-500 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com"
                className="hover:text-orange-500 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="rounded-lg overflow-hidden border-4 border-orange-300 shadow-md">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.955092242533!2d-74.006015384592!3d40.71277577933119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x7e8f0c2eecf2dca2!2sNew%20York%20City!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
