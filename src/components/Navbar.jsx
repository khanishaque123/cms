import React from 'react';
import { Sun, Moon, Bell, User } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }){
  return (
    <header className="flex items-center justify-between px-6 py-4 card-glass">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-purple-700/80 to-cyan-500/30 shadow-md">
          <span className="text-white font-bold">MC</span>
        </div>
        <div>
          <div className="text-sm text-gray-300">Welcome back</div>
          <div className="text-lg font-semibold text-white">Admin</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button title="Notifications" className="relative p-2 rounded-md bg-white/5 hover:bg-white/6 transition">
          <Bell className="w-5 h-5 text-white/90" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-400 rounded-full" />
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-gradient-to-br from-white/6 to-white/3 hover:brightness-110 transition"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-white" />}
        </button>

        <div className="flex items-center gap-2 p-2 rounded-lg bg-white/3">
          <img src="https://avatars.dicebear.com/api/initials/admin.svg" alt="avatar" className="w-8 h-8 rounded-full" />
          <div className="text-sm">
            <div className="font-medium text-white">Admin</div>
            <div className="text-xs text-gray-300">Super Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}
