import React from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";

export default function MediaManager() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg w-80 md:w-96 text-center"
      >
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
          Upload Media Files
        </h2>
        <div className="border-2 border-dashed border-indigo-400 rounded-lg p-6 hover:bg-indigo-50 dark:hover:bg-gray-800 transition">
          <Upload className="mx-auto mb-3 text-indigo-600 dark:text-indigo-400" />
          <p className="text-gray-600 dark:text-gray-300">
            Drag & drop files here or click to upload
          </p>
        </div>
      </motion.div>
    </div>
  );
}
