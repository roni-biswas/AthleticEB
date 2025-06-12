import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGoogle,
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import Lottie from "lottie-react";
import loginAnimation from "../../assets/animation/lottie-login.json";
import { Link } from "react-router";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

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
          <Lottie animationData={loginAnimation} loop className="w-80 h-80" />
        </div>

        {/* Login Form */}
        <div className="flex-1 w-full">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
            Welcome Back
          </h2>

          <form className="space-y-4">
            {/* Email Input */}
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

            {/* Password Input with Eye Toggle */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-600">Password</span>
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-bordered w-full pl-10 pr-10 bg-gray-800 text-white"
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
            </div>

            {/* Submit Button */}
            <div className="form-control mt-4">
              <button className="btn w-full bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-transform duration-300">
                Sign In
              </button>
            </div>

            {/* Divider */}
            <div className="divider text-gray-500">OR</div>

            {/* Google Login Button */}
            <button className="btn w-full bg-white text-black border-gray-200 hover:scale-105 transition-transform duration-300">
              <svg
                aria-label="Google logo"
                width="18"
                height="18"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path fill="#fff" d="M0 0h512v512H0z" />
                <path
                  fill="#EA4335"
                  d="M113 209l-39-29a192 192 0 01312-74l-46 48c-38-31-98-41-148 5z"
                />
                <path
                  fill="#FBBC05"
                  d="M74 180a192 192 0 00-5 152l61-48c-13-36-14-64 0-104z"
                />
                <path
                  fill="#34A853"
                  d="M69 332a192 192 0 00318 67l-61-48c-42 25-99 26-138-15z"
                />
                <path
                  fill="#4285F4"
                  d="M387 267H256v-76h131a161 161 0 01-4 76z"
                />
              </svg>
              <span className="ml-2">Login with Google</span>
            </button>

            {/* Register Link */}
            <p className="text-sm text-center mt-4 text-gray-400">
              Don&apos;t have an account?
              <Link to="/register" className="text-orange-400 hover:underline">
                Create one
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default SignIn;
