import React from "react";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { FaGoogle } from "react-icons/fa";

const SocialLogin = ({ from }) => {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  // sign in with google
  const handleGoogleSubmit = () => {
    signInWithGoogle()
      .then((result) => {
        if (result.user) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "User's Successfully Sing-In!",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate(from || "/");
        }
      })
      .catch((error) => {
        console.log(error.code);
      });
  };
  return (
    <button
      onClick={handleGoogleSubmit}
      className="btn w-full bg-white text-black border-gray-200 hover:scale-105 transition-transform duration-300"
    >
      <FaGoogle className="text-lg mr-2" />
      Sign in with Google
    </button>
  );
};

export default SocialLogin;
