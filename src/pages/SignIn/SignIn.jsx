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
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../Shared/SocialLogin";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const SignIn = () => {
  const { signInUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state || "/";

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    // firebase sign in send
    signInUser(email, password)
      .then((result) => {
        if (result.user) {
          Swal.fire({
            icon: "success",
            title: "Login Successful!",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate(`${location.state ? location.state : "/"}`);
        }
      })
      .catch((error) => {
        // Errors from createUser (like email-already-in-use)
        if (error.code === "auth/invalid-credential") {
          Swal.fire({
            icon: "error",
            title: "Email/Password is Invalid",
            text: "Please try signing in or use a different email/password.",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Sign in Failed",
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
          <Lottie animationData={loginAnimation} loop className="w-80 h-80" />
        </div>

        {/* Login Form */}
        <div className="flex-1 w-full">
          <h2 className="text-3xl font-bold text-orange-500 mb-6 text-center">
            Welcome Back
          </h2>

          <form onSubmit={handleSignIn} className="space-y-4">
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
              <button
                type="submit"
                className="btn w-full bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-transform duration-300"
              >
                Sign In
              </button>
            </div>
          </form>
          {/* Divider */}
          <div className="divider text-gray-500">OR</div>

          {/* Google Login Button */}
          <SocialLogin from={from} />

          {/* Register Link */}
          <p className="text-sm text-center mt-4 text-gray-400">
            Don&apos;t have an account?
            <Link to="/register" className="text-orange-400 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default SignIn;
