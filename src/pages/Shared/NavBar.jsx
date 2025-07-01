import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import brandLogo from "../../assets/brand-logo.png";
import avatarIcon from "../../assets/avater.png";

const NavBar = () => {
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleSingOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Successfully Signed Out!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-md uppercase text-sm font-semibold tracking-wide transition-all duration-300 ${
      isActive ? "text-orange-500" : "text-gray-300"
    } hover:text-orange-400 hover:bg-orange-100/10`;

  const privateLinks = (
    <>
      <li>
        <NavLink to="/book-event" className={navLinkClass}>
          Book Event
        </NavLink>
      </li>
      <li>
        <NavLink to="/create-event" className={navLinkClass}>
          Create Event
        </NavLink>
      </li>
      <li>
        <NavLink to="/myBookings" className={navLinkClass}>
          My Bookings
        </NavLink>
      </li>
      <li>
        <NavLink to="/manageEvents" className={navLinkClass}>
          Manage Events
        </NavLink>
      </li>
    </>
  );

  const commonLinks = (
    <>
      <li>
        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/all-events" className={navLinkClass}>
          All Events
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>
      </li>
      {!user ? (
        <li>
          <NavLink to="/signIn" className={navLinkClass}>
            Login
          </NavLink>
        </li>
      ) : (
        <li>
          <button
            onClick={handleSingOut}
            className="block w-full text-left px-4 py-2 text-sm font-semibold uppercase text-gray-300 hover:bg-orange-100/10 hover:text-orange-500 transition-all rounded-md"
          >
            Logout
          </button>
        </li>
      )}
    </>
  );

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-gray-950 shadow-md" : "bg-gray-950/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="w-20 md:w-24">
          <img src={brandLogo} alt="Logo" className="w-full" />
        </Link>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-orange-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-4 text-sm">
          <ul className="flex gap-1">{commonLinks}</ul>

          {/* Avatar dropdown */}
          {user && (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="avatar btn btn-ghost btn-circle tooltip tooltip-bottom"
                data-tip={user?.displayName}
              >
                <div className="w-9 h-9 rounded-full ring-2 ring-orange-500 ring-offset-base-100 ring-offset-2 overflow-hidden">
                  <img
                    src={user.photoURL || avatarIcon}
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-gray-800 rounded-box w-52 text-white"
              >
                {privateLinks}
              </ul>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-gray-900 px-4 py-4 text-white z-40">
          <ul className="space-y-3">{commonLinks}</ul>
          {user && (
            <div className="mt-4">
              <p className="text-sm text-orange-400 mb-2">Profile</p>
              <ul className="space-y-2">{privateLinks}</ul>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default NavBar;
