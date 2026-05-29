import axios from "axios";
import { clearAuthCookies, getAccessToken } from "../utils/auth/cookies";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_URL,
  withCredentials: true,
  // timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      clearAuthCookies();
      const isLoginPage = window.location.pathname === "/login";
      if (!isLoginPage) {
        window.location.assign(
          `/login?from=${encodeURIComponent(window.location.pathname)}`,
        );
      }
    }

    const errorMessage =
      error.response?.data?.message || error.message || "Something went wrong";
    return Promise.reject(new Error(errorMessage));
  },
);
