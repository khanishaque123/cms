import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import DashboardCards from '../components/DashboardCards';
import MediaManager from '../components/MediaManager';

export default function AdminDashboard(){
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  // apply dark class on root
  React.useEffect(()=>{
    if(darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  },[darkMode]);

  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <DashboardCards />
            <MediaManager />
          </div>
        </main>
      </div>
    </div>
  );
}
