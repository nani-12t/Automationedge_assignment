// src/components/ChatHistory.jsx
import { useState, useEffect } from 'react';
import { X, Trash2, History, Menu, ChevronLeft } from 'lucide-react';

export default function ChatHistory({ onSelectChat, activeChatId }) {
  const [history, setHistory] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Toggle sidebar on mobile/desktop
  const toggleSidebar = () => setIsOpen(!isOpen);

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (window.innerWidth < 1024 && isOpen && !event.target.closest('.chat-sidebar')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('lovable-history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // Save history to localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('lovable-history', JSON.stringify(history));
    }
  }, [history]);

  const deleteChat = (id, e) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const clearAll = (e) => {
    e.stopPropagation();
    if (confirm('Clear all history?')) {
      setHistory([]);
      localStorage.removeItem('lovable-history');
    }
  };

  // Mobile toggle button
  const MobileToggle = () => (
    <button 
      onClick={toggleSidebar}
      className="lg:hidden fixed bottom-4 left-4 z-40 bg-purple-600 p-3 rounded-full shadow-lg hover:bg-purple-700 transition-all"
    >
      {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
    </button>
  );

  // Desktop toggle button
  const DesktopToggle = () => (
    <button 
      onClick={toggleSidebar}
      className="hidden lg:flex items-center justify-center absolute -right-10 top-1/2 transform -translate-y-1/2 w-10 h-20 bg-gray-800 rounded-r-lg hover:bg-gray-700 transition-all"
    >
      {isOpen ? (
        <ChevronLeft className="w-6 h-6 text-gray-300" />
      ) : (
        <span className="text-xs font-medium text-gray-300 -rotate-90 whitespace-nowrap">CHATS</span>
      )}
    </button>
  );

  return (
    <>
      <MobileToggle />
      <aside 
        className={`chat-sidebar fixed lg:relative z-30 w-64 h-screen bg-gray-800 border-r border-gray-700 transition-transform duration-300 ease-in-out transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-gray-700">
            <h3 className="font-bold text-white flex items-center gap-2">
              <History className="w-5 h-5" /> Chat History
            </h3>
            <button 
              onClick={clearAll} 
              className="text-red-400 hover:text-red-300 p-1"
              title="Clear all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            {history.length === 0 ? (
              <p className="text-gray-500 text-sm p-4 text-center">No chat history yet</p>
            ) : (
              <div className="space-y-2">
                {history.map((chat) => (
                  <div 
                    key={chat.id} 
                    className={`relative group p-2 rounded-lg transition-colors ${
                      activeChatId === chat.id 
                        ? 'bg-purple-600' 
                        : 'hover:bg-gray-700'
                    }`}
                    onClick={() => {
                      onSelectChat(chat.id);
                      if (window.innerWidth < 1024) setIsOpen(false);
                    }}
                  >
                    <div className="pr-6">
                      <div className="font-medium text-sm truncate">
                        {chat.prompt || 'New Chat'}
                      </div>
                      <div className="text-xs text-gray-400">
                        {new Date(chat.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <button 
                      onClick={(e) => deleteChat(chat.id, e)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 p-1"
                      title="Delete chat"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <DesktopToggle />
      </aside>
      
      {/* Overlay for mobile */}
      {isOpen && window.innerWidth < 1024 && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}