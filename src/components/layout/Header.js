import React from 'react';
import { Home, BookOpen, Plus, Shield, LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../lib/useAuth';
import { useIsAdmin } from '../../lib/useAdmin';

const Header = ({ currentPage, setCurrentPage }) => {
  const { user, profile, signOut } = useAuth();
  const { isAdmin } = useIsAdmin();

  const NavBtn = ({ page, icon: Icon, label, pages }) => {
    const isActive = pages ? pages.includes(currentPage) : currentPage === page;
    return (
      <button
        onClick={() => setCurrentPage(page)}
        className={`flex items-center gap-2 text-sm px-3 py-5 border-b-2 transition-colors ${isActive
          ? 'border-neu-red text-neu-red font-medium'
          : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
      >
        <Icon className="w-4 h-4" />
        {label}
      </button>
    );
  };

  const displayName = profile?.full_name || user?.email || '?';

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => setCurrentPage('home')} className="text-lg font-light text-gray-900 py-4">
              <span className="font-semibold">Prompt</span> Library
            </button>
            <nav className="flex items-center gap-1">
              <NavBtn page="home" icon={Home} label="Home" />
              <NavBtn page="browse" icon={BookOpen} label="Browse" pages={['browse', 'detail']} />
              <NavBtn page="contribute" icon={Plus} label="Contribute" />
              <NavBtn page="ethics" icon={ShieldCheck} label="Ethics" />
              {isAdmin && <NavBtn page="admin" icon={Shield} label="Admin" />}
            </nav>
          </div>
          <div>
            {user ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">
                    {displayName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <button onClick={signOut} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage('auth')}
                className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
              >
                <LogIn className="w-4 h-4" /> Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;