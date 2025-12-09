import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BrainCircuit, LayoutDashboard, BookOpen, Settings, User } from 'lucide-react';
import InterventionModal from '../learning/InterventionModal';

const Layout: React.FC = () => {
  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-100">
      
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <BrainCircuit className="text-blue-500 w-8 h-8" />
          <span className="ml-3 font-bold text-xl hidden lg:block tracking-tight">
            NeuroPath
          </span>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-2 lg:px-4">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem to="/learn" icon={<BookOpen size={20} />} label="Learning" />
          <NavItem to="/profile" icon={<User size={20} />} label="Profile" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <Outlet />
        <InterventionModal />
      </main>
    </div>
  );
};

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `
      flex items-center gap-3 px-3 py-3 rounded-lg transition-all
      ${isActive 
        ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}
    `}
  >
    <span className="shrink-0">{icon}</span>
    <span className="hidden lg:block text-sm font-medium">{label}</span>
  </NavLink>
);

export default Layout;