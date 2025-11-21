import React from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Smartphone, Monitor, LogOut, User } from 'lucide-react';
import clsx from 'clsx';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, theme, viewMode, toggleTheme, toggleViewMode, logout } = useApp();

  return (
    <div className={clsx(
      'min-h-screen transition-colors duration-300',
      theme === 'dark' 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900',
      viewMode === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'
    )}>
      {user && (
        <header className={clsx(
          'sticky top-0 z-50 backdrop-blur-sm border-b transition-colors duration-300',
          theme === 'dark' 
            ? 'bg-gray-800/90 border-gray-700' 
            : 'bg-white/90 border-gray-200'
        )}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className={clsx(
                  'w-8 h-8 rounded-lg flex items-center justify-center',
                  theme === 'dark' ? 'bg-blue-600' : 'bg-blue-500'
                )}>
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold">Smart Hospital HMS</h1>
                  <p className="text-xs opacity-70 capitalize">{user.role} Dashboard</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleTheme}
                  className={clsx(
                    'p-2 rounded-lg transition-colors',
                    theme === 'dark' 
                      ? 'hover:bg-gray-700 text-yellow-400' 
                      : 'hover:bg-gray-100 text-gray-600'
                  )}
                  title="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                
                <button
                  onClick={toggleViewMode}
                  className={clsx(
                    'p-2 rounded-lg transition-colors',
                    theme === 'dark' 
                      ? 'hover:bg-gray-700 text-blue-400' 
                      : 'hover:bg-gray-100 text-gray-600'
                  )}
                  title="Toggle view mode"
                >
                  {viewMode === 'mobile' ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                </button>
                
                <div className={clsx(
                  'hidden sm:flex items-center space-x-3 px-3 py-1 rounded-full text-sm',
                  theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                )}>
                  <span>{user.name}</span>
                </div>
                
                <button
                  onClick={logout}
                  className={clsx(
                    'p-2 rounded-lg transition-colors text-red-500',
                    theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                  )}
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>
      )}
      
      <main className={clsx(
        'transition-all duration-300',
        viewMode === 'mobile' ? 'p-4' : 'p-6'
      )}>
        {children}
      </main>
    </div>
  );
}