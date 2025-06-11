import { motion } from "framer-motion";
import Lottie from "lottie-react";
import notFoundAnimation from "../../assets/animation/404.json";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-900 px-4 py-16 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-lg"
      >
        {/* Lottie 404 animation */}
        <Lottie
          animationData={notFoundAnimation}
          loop
          className="w-76 h-76 mx-auto"
        />

        <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-gray-400 mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="btn bg-orange-500 text-white hover:bg-orange-600 transition duration-300"
        >
          Go Back Home
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
