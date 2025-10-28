import { useEffect } from "react";
import axiosClient from "../api/axiosClient";

export default function Dashboard() {
  useEffect(() => {
    axiosClient.get("/api/test").then((res) => {
      console.log("Backend Response:", res.data);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Dashboard Page 🎉</h1>
      <p className="text-gray-700">Backend se connection success hoga to console me message dikhega.</p>
    </div>
  );
}
