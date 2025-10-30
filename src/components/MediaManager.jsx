import React, { useEffect, useState } from 'react';
import { UploadCloud, Trash2, Edit3 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MediaManager(){
  const [items, setItems] = useState([]);
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState(null);

  useEffect(()=>{ fetchList(); },[]);

  async function fetchList(){
    // fetch from backend or mock data
    // for demo use unsplash placeholders
    const demo = Array.from({length:8}).map((_,i)=>({
      id: String(i+1),
      url: `https://source.unsplash.com/random/800x600?sig=${i}`,
      title: `Item ${i+1}`,
      type: 'image',
      size: 1024* (i+1)
    }));
    setItems(demo);
  }

  function onFiles(e){
    setFiles(prev => [...prev, ...Array.from(e.target.files)]);
  }

  function openPreview(item){
    setPreview(item);
  }

  function closePreview(){ setPreview(null); }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Media</h3>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-500 text-white cursor-pointer">
            <UploadCloud className="w-5 h-5" /> Upload
            <input type="file" multiple accept="image/*,video/*" onChange={onFiles} className="hidden" />
          </label>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {items.map(it => (
          <motion.div key={it.id} whileHover={{ scale: 1.03 }} className="relative rounded-2xl overflow-hidden card-glass cursor-pointer" onClick={()=>openPreview(it)}>
            <img src={it.url} alt={it.title} className="w-full h-48 object-cover" />
            <div className="p-3">
              <div className="text-sm text-white font-medium">{it.title}</div>
              <div className="text-xs text-gray-300 mt-1">{it.type} • {Math.round(it.size/1024)} KB</div>
            </div>
            <div className="absolute top-3 right-3 flex gap-2 opacity-0 hover:opacity-100 transition">
              <button className="p-2 rounded bg-white/6"><Edit3 className="w-4 h-4 text-white" /></button>
              <button className="p-2 rounded bg-red-600"><Trash2 className="w-4 h-4 text-white" /></button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview modal */}
      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={closePreview} />
          <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="max-w-4xl w-full p-4 card-glass rounded-2xl z-10">
            <div className="flex justify-between items-center mb-3">
              <div className="text-white font-semibold">{preview.title}</div>
              <button onClick={closePreview} className="text-white">Close</button>
            </div>
            <img src={preview.url} alt={preview.title} className="w-full h-96 object-contain rounded" />
          </motion.div>
        </div>
      )}
    </div>
  );
}
