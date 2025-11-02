import { useState } from 'react';
import { Bars3Icon, BellIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

export default function Header({ onNewChat, onToggleHistory }) {
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Lovable</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleHistory}
              className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800 transition-colors lg:hidden"
              aria-label="Toggle chat history"
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
            
            <button
              onClick={onNewChat}
              className="hidden md:flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
              New Chat
            </button>

            <div className="relative">
              <button 
                onClick={() => setShowNotifs(!showNotifs)}
                className="p-2 text-gray-400 hover:text-white rounded-full relative"
              >
                <BellIcon className="w-5 h-5 md:w-6 md:h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  3
                </span>
              </button>
              {showNotifs && (
                <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-lg shadow-lg py-1 z-50">
                  <div className="px-4 py-3 border-b border-gray-700">
                    <p className="text-sm font-medium text-white">Notifications</p>
                  </div>
                  <div className="py-1">
                    <div className="px-4 py-3 hover:bg-gray-700 cursor-pointer">
                      <p className="text-sm text-gray-300">No new notifications</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-2 bg-gray-800/50 px-3 py-2 rounded-lg text-sm backdrop-blur-sm border border-gray-700 hover:border-purple-500 transition-all"
              >
                <span>Lovable clone</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <button
                type="button"
                className="bg-gray-800 flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500"
                id="user-menu-button"
                aria-expanded="false"
                aria-haspopup="true"
              >
                <span className="sr-only">Open user menu</span>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-medium">
                  U
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}