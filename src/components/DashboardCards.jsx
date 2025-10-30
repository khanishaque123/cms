import React from 'react';
import { Image, Video, Trash2, Upload } from 'lucide-react';
import { motion } from 'framer-motion';

const cards = [
  { title: 'Images', value: 124, icon: Image, color: 'border-t-neon-400' },
  { title: 'Videos', value: 58, icon: Video, color: 'border-t-purple-500' },
  { title: 'Deleted', value: 12, icon: Trash2, color: 'border-t-pink-500' },
  { title: 'Uploads Today', value: 9, icon: Upload, color: 'border-t-green-400' },
];

export default function DashboardCards(){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((c,i)=>(
        <motion.div key={i} whileHover={{ y:-6 }} className={`card-glass p-5 rounded-2xl card-neon transition-smooth`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-300">{c.title}</div>
              <div className="text-2xl font-bold text-white mt-2">{c.value}</div>
            </div>
            <div className="p-3 rounded-lg bg-white/6">
              <c.icon className="w-7 h-7 text-white/90" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
