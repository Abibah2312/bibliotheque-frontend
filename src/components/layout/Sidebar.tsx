import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  BookOpen, LayoutDashboard, BookMarked, Clock,
  Library, User, Settings, LogOut, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  section?: string;
}

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const navItems: SidebarItem[] = [
    { icon: <LayoutDashboard size={18} />, label: 'Vue d\'ensemble', path: '/dashboard', section: 'Principal' },
    { icon: <BookMarked size={18} />, label: 'Mes emprunts', path: '/dashboard/borrows', section: 'Principal' },
    { icon: <Clock size={18} />, label: 'Historique', path: '/dashboard/history', section: 'Principal' },
    { icon: <Library size={18} />, label: 'Catalogue', path: '/dashboard/catalogue', section: 'Bibliothèque' },
    { icon: <User size={18} />, label: 'Mon profil', path: '/dashboard/profile', section: 'Compte' },
    { icon: <Settings size={18} />, label: 'Paramètres', path: '/dashboard/settings', section: 'Compte' },
  ];

  const sections = [...new Set(navItems.map(i => i.section))];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className={`
      relative flex flex-col bg-forest-900 text-white transition-all duration-300
      ${collapsed ? 'w-16' : 'w-60'}
      min-h-screen flex-shrink-0
    `}>
      {/* Logo — clique pour revenir à l'accueil */}
      <div
        className={`flex items-center gap-3 px-4 py-5 border-b border-forest-700 cursor-pointer hover:bg-forest-800 transition-colors ${collapsed ? 'justify-center' : ''}`}
        onClick={() => navigate('/')}
        title="Retour à l'accueil"
      >
        <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
          <BookOpen size={18} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-display text-lg font-bold text-white">
            Biblio<span className="text-amber-400">Tech</span>
          </span>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-16 w-6 h-6 bg-forest-700 rounded-full flex items-center justify-center border-2 border-forest-900 hover:bg-amber-500 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* User mini-profile */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-forest-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-forest-900 font-bold text-sm flex-shrink-0">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate font-body">{user?.name}</p>
              <p className="text-xs text-forest-300 truncate font-body">{user?.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-5 overflow-y-auto">
        {sections.map(section => (
          <div key={section}>
            {!collapsed && (
              <p className="text-xs text-forest-400 uppercase tracking-widest px-2 mb-2 font-body">{section}</p>
            )}
            <div className="space-y-1">
              {navItems
                .filter(item => item.section === section)
                .map(item => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all duration-150
                        ${isActive
                          ? 'bg-amber-500 text-white shadow-md'
                          : 'text-forest-200 hover:bg-forest-700 hover:text-white'}
                        ${collapsed ? 'justify-center' : ''}
                      `}
                      title={collapsed ? item.label : undefined}
                    >
                      <span className="flex-shrink-0">{item.icon}</span>
                      {!collapsed && <span>{item.label}</span>}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-2 py-4 border-t border-forest-700">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-forest-200 hover:bg-red-900/50 hover:text-red-300 transition-all ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Se déconnecter' : undefined}
        >
          <LogOut size={18} />
          {!collapsed && <span>Se déconnecter</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
