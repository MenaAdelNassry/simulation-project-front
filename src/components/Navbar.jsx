import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, Activity } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { path: '/', label: 'Setup', icon: <PlusCircle size={18} /> },
    { path: '/history', label: 'History', icon: <History size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 mb-8">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Branding */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Activity size={24} />
          </div>
          <span className="font-black text-xl text-slate-800 tracking-tighter">ER SIMULATOR</span>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all
                ${isActive 
                  ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
              `}
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
          
          {/* Dashboard Link - Special Case (Only visible if you are on a dashboard) */}
          <NavLink
             to="#" // This is just a placeholder to show the active style if needed
             className="flex items-center gap-2 px-4 py-2 text-slate-300 cursor-not-allowed font-bold text-sm"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;