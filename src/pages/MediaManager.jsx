import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function MediaManager() {
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState([]);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const res = await axiosClient.post("/media/upload", formData);
    setMedia([...media, res.data]);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-0 lg:ml-64">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6">Media Manager</h2>
          <div className="mb-6 flex items-center gap-4">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="border p-2 rounded-md"
            />
            <button
              onClick={handleUpload}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Upload
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {media.map((item, i) => (
              <div key={i} className="bg-white shadow rounded-md overflow-hidden">
                {item.type.startsWith("image") ? (
                  <img src={item.url} alt="media" className="w-full h-40 object-cover" />
                ) : (
                  <video src={item.url} controls className="w-full h-40 object-cover"></video>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
