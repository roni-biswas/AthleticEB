import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import brandLogo from "../../assets/brand-logo.png";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-16 xl:px-24 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
        {/* Brand & Description */}
        <div>
          <Link to="/" className="inline-block mb-4">
            <img src={brandLogo} alt="Brand Logo" className="w-24" />
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            Discover amazing events, book tickets, and manage your bookings —
            all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-orange-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/all-events"
                className="hover:text-orange-500 transition"
              >
                All Events
              </Link>
            </li>
            <li>
              <Link
                to="/create-event"
                className="hover:text-orange-500 transition"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link
                to="/myBookings"
                className="hover:text-orange-500 transition"
              >
                My Bookings
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Email: info@example.com</li>
            <li>Phone: +880 123 456 789</li>
            <li>Location: Dhaka, Bangladesh</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-xl text-gray-400">
            <a href="#" className="hover:text-blue-600 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-orange-500 font-semibold">AthleticHub</span>. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
