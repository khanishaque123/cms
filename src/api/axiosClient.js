import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5001", // ✅ matches backend
  headers: {
    "Content-Type": "application/json", // ✅ important
  },
});

export default axiosClient;
