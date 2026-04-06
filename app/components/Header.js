'use client';

import { useState, useEffect } from 'react';
import { useFinance } from '@/app/context/FinanceContext';

export default function Header() {
  const { role, setRole, darkMode, setDarkMode } = useFinance();
  const [showRolePopup, setShowRolePopup] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Show popup after 2 seconds on page load
    const timer = setTimeout(() => {
      setShowRolePopup(true);
    }, 2000);

    // Hide popup after 5 seconds
    const hideTimer = setTimeout(() => {
      setShowRolePopup(false);
    }, 7000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleRole = () => {
    setRole(role === 'viewer' ? 'admin' : 'viewer');
  };

  return (
    <header className={`${darkMode ? 'bg-gray-900/95 backdrop-blur-lg border-b border-gray-800' : 'bg-white/95 backdrop-blur-lg border-b border-gray-200'} shadow-lg sticky top-0 z-50 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-xl sm:text-2xl font-bold text-white">F</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">✓</span>
              </div>
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                FinDash
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Smart finance overview
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleDarkMode}
              className={`relative px-3 py-2 rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center ${
                darkMode
                  ? 'bg-slate-200 text-slate-900 shadow-sm shadow-yellow-500/10 hover:bg-slate-100'
                  : 'bg-slate-900 text-white shadow-sm shadow-slate-800/20 hover:bg-slate-800'
              }`}
            >
              {darkMode ? '☀' : '☾'}
            </button>

            <div className="relative">
              <button
                onClick={toggleRole}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`relative px-3 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                  role === 'admin'
                    ? 'bg-red-500 text-white shadow-sm shadow-red-500/20 hover:bg-red-600'
                    : 'bg-blue-600 text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700'
                }`}
              >
                {role === 'admin' ? 'Admin' : 'Viewer'}
              </button>

              {(showRolePopup || isHovered) && (
                <>
                  {showRolePopup && (
                    <div
                      className="fixed inset-0 z-40 bg-black/30 sm:hidden"
                      onClick={() => setShowRolePopup(false)}
                    />
                  )}
                  <div className={`absolute top-full mt-3 right-0 z-50 w-[calc(100vw-2rem)] max-w-[260px] sm:w-auto sm:max-w-sm rounded-2xl transition-all duration-300 ${
                    showRolePopup ? 'animate-fade-in' : ''
                  }`}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-full relative">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          role === 'admin' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-blue-100 dark:bg-blue-900/30'
                        }`}>
                          <span className="text-base">
                            {role === 'admin' ? '🛡️' : '👤'}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                              {role === 'admin' ? 'Admin mode active' : 'Viewer mode active'}
                            </p>
                            {showRolePopup && (
                              <button
                                onClick={() => setShowRolePopup(false)}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                            {role === 'admin'
                              ? 'Full access for adding and editing entries.'
                              : 'Switch to Admin for complete control.'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
