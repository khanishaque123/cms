import React from 'react';
import { Home, ImageIcon, Video, Settings, Menu } from 'lucide-react';

const menu = [
  { name: 'Dashboard', icon: <Home size={16} /> },
  { name: 'Media', icon: <ImageIcon size={16} /> },
  { name: 'Videos', icon: <Video size={16} /> },
  { name: 'Settings', icon: <Settings size={16} /> },
];

export default function Sidebar({ collapsed, setCollapsed }){
  return (
    <aside className={`h-screen p-4 card-glass ${collapsed ? 'w-20' : 'w-72'} transition-all`}>
      <div className="flex items-center justify-between mb-6">
        {!collapsed && <div className="text-lg font-bold text-white">Modern CMS</div>}
        <button onClick={() => setCollapsed(c => !c)} className="p-2 rounded-md bg-white/6">
          <Menu className="w-5 h-5 text-white" />
        </button>
      </div>

      <nav className="space-y-2">
        {menu.map((m) => (
          <button key={m.name} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition text-white/90">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-700/50 to-cyan-400/20 flex items-center justify-center">
              {m.icon}
            </div>
            {!collapsed && <span>{m.name}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto text-xs text-gray-400">
        {!collapsed && <div>v1.0 • dark premium</div>}
      </div>
    </aside>
  );
}
