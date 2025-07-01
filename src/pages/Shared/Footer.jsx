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
    <footer className="bg-gray-950 text-gray-300 relative">
      {/* Gradient top border */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-400" />

      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-16 xl:px-24 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand & Description */}
        <div>
          <Link to="/" className="inline-block mb-4">
            <img src={brandLogo} alt="Brand Logo" className="w-24" />
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Discover and book athletic events near you. Create, manage, and
            share your own too — all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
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
            <li>
              <span className="font-medium text-gray-300">Email:</span>{" "}
              info@example.com
            </li>
            <li>
              <span className="font-medium text-gray-300">Phone:</span> +880 123
              456 789
            </li>
            <li>
              <span className="font-medium text-gray-300">Location:</span>{" "}
              Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-lg text-gray-400">
            <a
              href="https://www.facebook.com"
              aria-label="Facebook"
              className="hover:text-blue-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.twitter.com"
              aria-label="Twitter"
              className="hover:text-sky-400 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com"
              aria-label="Instagram"
              className="hover:text-pink-500 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com"
              aria-label="LinkedIn"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-900 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-orange-500 font-semibold">AthleticHub</span>. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
