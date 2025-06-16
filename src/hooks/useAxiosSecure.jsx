import { useEffect } from "react";
import axios from "axios";
import useAuth from "./useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true,
});

const useAxiosSecure = () => {
  const { signOutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Setup interceptors ONCE when this hook is used
    const reqInterceptor = axiosInstance.interceptors.request.use(
      (config) => {
        // You can log or modify headers here if needed
        return config;
      },
      (error) => Promise.reject(error)
    );

    const resInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          signOutUser()
            .then(() => {
              Swal.fire({
                position: "top-end",
                icon: "error",
                title: "401 Unauthorized",
                showConfirmButton: false,
                timer: 1500,
              });
              navigate("/signIn");
            })
            .catch((error) => {
              console.log(error.code);
            });
        }

        if (error.response?.status === 403) {
          signOutUser()
            .then(() => {
              Swal.fire({
                position: "top-end",
                icon: "error",
                title: "403 Forbidden",
                showConfirmButton: false,
                timer: 1500,
              });
              navigate("/signIn");
            })
            .catch((error) => {
              console.log(error.code);
            });
        }

        return Promise.reject(error);
      }
    );

    // Clean up interceptors when the component unmounts
    return () => {
      axiosInstance.interceptors.request.eject(reqInterceptor);
      axiosInstance.interceptors.response.eject(resInterceptor);
    };
  }, [navigate, signOutUser]);

  return axiosInstance;
};

export default useAxiosSecure;
