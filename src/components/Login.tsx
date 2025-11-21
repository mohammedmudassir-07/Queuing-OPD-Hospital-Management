import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Smartphone, Monitor, Guitar as Hospital, User, Lock } from 'lucide-react';
import clsx from 'clsx';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, theme, viewMode, toggleTheme, toggleViewMode } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className={clsx(
      'min-h-screen flex items-center justify-center transition-colors duration-300',
      theme === 'dark' 
        ? 'bg-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
      viewMode === 'mobile' ? 'p-4' : 'p-8'
    )}>
      <div className="absolute top-4 right-4 flex items-center space-x-2">
        <button
          onClick={toggleTheme}
          className={clsx(
            'p-3 rounded-full transition-all duration-300 shadow-lg',
            theme === 'dark' 
              ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' 
              : 'bg-white hover:bg-gray-50 text-gray-600'
          )}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <button
          onClick={toggleViewMode}
          className={clsx(
            'p-3 rounded-full transition-all duration-300 shadow-lg',
            theme === 'dark' 
              ? 'bg-gray-800 hover:bg-gray-700 text-blue-400' 
              : 'bg-white hover:bg-gray-50 text-gray-600'
          )}
          title="Toggle view mode"
        >
          {viewMode === 'mobile' ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
        </button>
      </div>

      <div className={clsx(
        'w-full max-w-md transform transition-all duration-300',
        viewMode === 'mobile' ? 'scale-90' : 'scale-100'
      )}>
        <div className={clsx(
          'backdrop-blur-sm rounded-2xl p-8 shadow-2xl border transition-colors duration-300',
          theme === 'dark' 
            ? 'bg-gray-800/90 border-gray-700' 
            : 'bg-white/90 border-gray-200'
        )}>
          <div className="text-center mb-8">
            <div className={clsx(
              'w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 shadow-lg',
              theme === 'dark' ? 'bg-blue-600' : 'bg-gradient-to-r from-blue-500 to-indigo-600'
            )}>
              <Hospital className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Smart Hospital HMS</h1>
            <p className={clsx(
              'text-sm',
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            )}>
              OPD & Admission Management System
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <div className="relative">
                <User className={clsx(
                  'absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                )} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={clsx(
                    'w-full pl-11 pr-4 py-3 rounded-lg border transition-colors duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  )}
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className={clsx(
                  'absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                )} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={clsx(
                    'w-full pl-11 pr-4 py-3 rounded-lg border transition-colors duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                    theme === 'dark' 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  )}
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 shadow-lg"
            >
              Sign In
            </button>
          </form>

          <div className={clsx(
            'mt-8 p-4 rounded-lg text-sm',
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          )}>
            
          </div>
        </div>
      </div>
    </div>
  );
}