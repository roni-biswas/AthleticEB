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
    <section className="min-h-screen bg-[#0f172a] pt-28 pb-20 px-4 md:px-16 lg:px-24 transition-colors text-gray-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start bg-[#1e293b] p-8 rounded-xl shadow-lg">
        {/* Left Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-amber-400 mb-6 text-center">
            Get in Touch
          </h2>

          {submitted ? (
            <p className="bg-amber-500 bg-opacity-20 p-4 rounded-md text-center text-amber-300 font-semibold">
              Thank you! We'll get back to you shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 font-medium text-gray-300"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-2 rounded-lg bg-[#334155] text-gray-100 border border-[#475569] placeholder-gray-400 focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 font-medium text-gray-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-lg bg-[#334155] text-gray-100 border border-[#475569] placeholder-gray-400 focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 font-medium text-gray-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2 rounded-lg bg-[#334155] text-gray-100 border border-[#475569] placeholder-gray-400 focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 transition-all text-gray-900 font-semibold py-2 rounded-lg"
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
            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              Contact Info
            </h3>

            <div className="flex items-center space-x-3 text-gray-300">
              <FaEnvelope className="text-amber-400" />
              <span>hello@eventhub.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <FaPhone className="text-amber-400" />
              <span>+1 (123) 456-7890</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-300">
              <FaMapMarkerAlt className="text-amber-400" />
              <span>123 Event St, New York, NY</span>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-xl font-semibold text-amber-300 mb-3">
              Follow Us
            </h4>
            <div className="flex space-x-4 text-amber-400 text-2xl">
              <a
                href="https://www.facebook.com"
                className="hover:text-amber-500 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.twitter.com"
                className="hover:text-amber-500 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com"
                className="hover:text-amber-500 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="rounded-lg overflow-hidden border-4 border-amber-400 shadow-md">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.955092242533!2d-74.006015384592!3d40.71277577933119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x7e8f0c2eecf2dca2!2sNew%20York%20City!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
              width="100%"
              height="200"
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
