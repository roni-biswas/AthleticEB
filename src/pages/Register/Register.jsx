import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaImage,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { MdDone } from "react-icons/md";
import Lottie from "lottie-react";
import registerAnimation from "../../assets/animation/lottie-register.json";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import SocialLogin from "../Shared/SocialLogin";

const Register = () => {
  const { createUser, setUser, updateUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state || "/";
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    digit: false,
    lower: false,
    upper: false,
  });

  // password validation
  const handlePasswordValidation = (value) => {
    const isSixCar = /^.{6,}$/;
    const digitRegex = /(?=.*\d)/;
    const upperCaseRegex = /(?=.*[A-Z])/;
    const lowerCaseRegex = /(?=.*[a-z])/;

    setPasswordValidations({
      length: isSixCar.test(value),
      digit: digitRegex.test(value),
      lower: lowerCaseRegex.test(value),
      upper: upperCaseRegex.test(value),
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { name, email, password, photo } = Object.fromEntries(
      formData.entries()
    );

    // Check password validity first
    if (!Object.values(passwordValidations).every(Boolean)) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Your password is invalid!",
      });
      return;
    }
    // create user in the firebase
    createUser(email, password)
      .then((result) => {
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...result?.user, displayName: name, photoURL: photo });
            Swal.fire({
              icon: "success",
              title: "Your account is created.",
              showConfirmButton: false,
              timer: 1500,
            });
            navigate("/");
          })
          .catch((error) => {
            Swal.fire({
              icon: "error",
              title: "Profile Update Failed",
              text: error.message,
            });
          });
      })
      .catch((error) => {
        // Errors from createUser (like email-already-in-use)
        if (error.code === "auth/email-already-in-use") {
          Swal.fire({
            icon: "error",
            title: "Email Already in Use",
            text: "Please try signing in or use a different email.",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Registration Failed",
            text: error.message,
          });
        }
      });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-10 pt-28 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-base-100 shadow-2xl rounded-2xl p-8 max-w-5xl w-full flex flex-col lg:flex-row items-center gap-10"
      >
        {/* Lottie Animation */}
        <div className="hidden lg:flex flex-1 justify-center">
          <Lottie
            animationData={registerAnimation}
            loop
            className="w-80 h-80"
          />
        </div>

        {/* Register Form */}
        <div className="flex-1 w-full">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
            Create an Account
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full Name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-600">Full Name</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  className="input input-bordered w-full pl-10 bg-gray-800 text-white"
                  required
                />
                <FaUser className="absolute top-1/2 left-3 transform -translate-y-1/2 text-orange-400" />
              </div>
            </div>

            {/* Photo URL */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-600">Photo URL</span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  name="photo"
                  placeholder="Profile photo URL"
                  className="input input-bordered w-full pl-10 bg-gray-800 text-white"
                  required
                />
                <FaImage className="absolute top-1/2 left-3 transform -translate-y-1/2 text-orange-400" />
              </div>
            </div>

            {/* Email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-600">Email</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full pl-10 bg-gray-800 text-white"
                  required
                />
                <FaEnvelope className="absolute top-1/2 left-3 transform -translate-y-1/2 text-orange-400" />
              </div>
            </div>

            {/* Password */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-600">Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  className="input input-bordered w-full pl-10 pr-10 bg-gray-800 text-white"
                  onChange={(e) => handlePasswordValidation(e.target.value)}
                  required
                />
                <FaLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-orange-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-3 transform -translate-y-1/2 text-orange-400 hover:text-orange-300"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* Password Validation Messages */}
              <div className="mt-2 text-sm">
                <p className="flex flex-col text-red-500 gap-1">
                  <span
                    className={`flex items-center gap-1.5 ${
                      passwordValidations.length && "text-green-500"
                    }`}
                  >
                    {passwordValidations.length && <MdDone />} Must be at least
                    6 characters
                  </span>
                  <span
                    className={`flex items-center gap-1.5 ${
                      passwordValidations.digit && "text-green-500"
                    }`}
                  >
                    {passwordValidations.digit && <MdDone />} Include at least
                    one number
                  </span>
                  <span
                    className={`flex items-center gap-1.5 ${
                      passwordValidations.upper && "text-green-500"
                    }`}
                  >
                    {passwordValidations.upper && <MdDone />} One uppercase
                    letter
                  </span>
                  <span
                    className={`flex items-center gap-1.5 ${
                      passwordValidations.lower && "text-green-500"
                    }`}
                  >
                    {passwordValidations.lower && <MdDone />} One lowercase
                    letter
                  </span>
                </p>
              </div>
            </div>

            {/* Register Button */}
            <div className="form-control mt-4">
              <button
                type="submit"
                className="btn w-full bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-transform duration-300"
              >
                Register
              </button>
            </div>
          </form>
          {/* Divider */}
          <div className="divider text-gray-500">OR</div>

          {/* Google Sign In */}
          <SocialLogin from={from} />

          {/* Login Link */}
          <p className="text-sm text-center mt-4 text-gray-400">
            Already have an account?{" "}
            <Link to="/signIn" className="text-orange-400 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Register;
