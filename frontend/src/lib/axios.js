import axios from "axios";

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.mode === "development" // correct property
      ? "http://localhost:5000/api"        // your backend dev server
      : "/api",                             // production
  withCredentials: true,                   // send cookies if needed
});

export default axiosInstance;
