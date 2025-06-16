import React, { useEffect, useState } from "react";
import brandLogo from "../../assets/brand-logo.png";
import avatarIcon from "../../assets/avater.png";
import { Link, NavLink, useNavigate } from "react-router"; // fixed router import
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const NavBar = () => {
  const { user, signOutUser } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  const handleSingOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "User's Successfully SingOut!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch((error) => {
        console.log(error.code);
      });
  };

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `block text-sm font-semibold uppercase tracking-wide px-4 py-2 rounded-md transition-transform duration-300 ${
      isActive ? "text-orange-600" : "text-gray-700"
    } hover:bg-orange-100 hover:text-orange-700 hover:scale-105`;

  const privetLinks = (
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
            className="block text-sm font-semibold uppercase tracking-wide px-4 py-2 rounded-md transition-transform duration-300 text-gray-700 hover:bg-orange-100 hover:text-orange-700 hover:scale-105"
          >
            Logout
          </button>
        </li>
      )}
    </>
  );

  return (
    <header
      className={`w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "fixed top-0 bg-gray-950 opacity-100 shadow-lg"
          : "absolute top-0 bg-gray-950/80 opacity-90"
      }`}
    >
      <div className="navbar p-0 py-3 max-w-screen-7xl mx-auto px-4 md:px-12 lg:px-16 xl:px-24">
        {/* Left */}
        <div className="navbar-start">
          <Link to="/" className="w-16 md:w-24">
            <img src={brandLogo} alt="Brand Logo" />
          </Link>
        </div>

        {/* Right */}
        <div className="navbar-end w-full justify-end items-center space-x-4">
          {/* Mobile menu button */}
          <div className="lg:hidden relative mr-0">
            <button
              onClick={toggleMobileMenu}
              className="btn p-0 bg-transparent border-0 shadow-none text-white"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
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
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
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

            {/* Dropdown menu */}
            <div
              className={`absolute right-0 mt-3 w-64 z-30 rounded-lg bg-white shadow-lg transform transition-transform duration-300 origin-top-right ${
                isMobileMenuOpen ? "scale-100" : "scale-0 pointer-events-none"
              }`}
            >
              <ul className="p-4 space-y-2 text-gray-800">
                {/* Profile section with submenu */}
                <li className="relative group">
                  <div
                    className="bg-orange-100 w-full text-gray-800 px-4 py-2 rounded-md font-semibold uppercase cursor-pointer tooltip tooltip-bottom"
                    data-tip={
                      user ? (user?.displayName ? user?.displayName : "") : ""
                    }
                  >
                    Profile
                  </div>
                  <ul className="absolute top-0 right-full mt-0 mr-2 w-48 bg-white rounded-md p-2 transform scale-0 group-hover:scale-100 origin-right transition-transform duration-300 shadow-lg z-20">
                    {privetLinks}
                  </ul>
                </li>

                {/* Main links (full width, styled) */}
                {commonLinks}
              </ul>
            </div>
          </div>

          {/* Desktop menu */}
          <div className="hidden lg:flex items-center space-x-4">
            <ul className="menu menu-horizontal px-1 text-base-100">
              {commonLinks}
            </ul>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn p-0 bg-transparent border-0 shadow-none avatar tooltip tooltip-bottom"
                data-tip={
                  user ? (user?.displayName ? user?.displayName : "") : ""
                }
              >
                <div className="w-8 h-8 rounded-full ring-2 ring-orange-700 ring-offset-base-100 ring-offset-2 overflow-hidden">
                  {user ? (
                    <img
                      src={user.photoURL}
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={avatarIcon}
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2"
              >
                {privetLinks}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
