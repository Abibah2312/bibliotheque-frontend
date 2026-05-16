import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Search, Bell, Home } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';

const DashboardLayout: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            {/* Back to home — one click */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 text-xs font-body text-gray-400 hover:text-forest-700 transition-colors group"
              title="Retour à l'accueil"
            >
              <Home size={15} className="group-hover:text-forest-600 transition-colors" />
              <span className="hidden sm:inline">Accueil</span>
            </button>
            <span className="text-gray-200 hidden sm:inline">|</span>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400 font-body">
              <span>Tableau de bord</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:flex items-center">
              <Search size={16} className="absolute left-3 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl w-52 focus:outline-none focus:ring-2 focus:ring-forest-500 font-body"
              />
            </div>

            {/* Notification bell */}
            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-500 transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full"></span>
            </button>

            {/* Avatar */}
            <div
              onClick={() => navigate('/dashboard/profile')}
              className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-forest-900 font-bold text-sm cursor-pointer hover:ring-2 hover:ring-amber-300 transition-all"
              title="Mon profil"
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
