import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bars3Icon, 
  MagnifyingGlassIcon, 
  MicrophoneIcon,
  VideoCameraIcon,
  BellIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

interface HeaderProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, sidebarOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/results?search_query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 h-16">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left section - Menu and Logo */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <Bars3Icon className="w-6 h-6" />
          </button>
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-1 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-youtube-red rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">▶</span>
            </div>
            <span className="text-xl font-bold text-gray-900 hidden sm:block">
              YouTube
            </span>
          </button>
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-2xl mx-4">
          <form onSubmit={handleSearch} className="flex">
            <div className="flex-1 flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-gray-50 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-100 transition-colors"
                aria-label="Search"
              >
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <button
              type="button"
              className="ml-2 p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Voice search"
            >
              <MicrophoneIcon className="w-5 h-5 text-gray-600" />
            </button>
          </form>
        </div>

        {/* Right section - User controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate('/upload')}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Create"
          >
            <VideoCameraIcon className="w-6 h-6 text-gray-600" />
          </button>
          <button
            className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
            aria-label="Notifications"
          >
            <BellIcon className="w-6 h-6 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-youtube-red rounded-full"></span>
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Profile"
          >
            <UserCircleIcon className="w-8 h-8 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;