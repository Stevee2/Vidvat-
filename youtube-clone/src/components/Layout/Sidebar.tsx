import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  FireIcon,
  PlayIcon,
  ClockIcon,
  BookmarkIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  FlagIcon
} from '@heroicons/react/24/outline';
import {
  HomeIcon as HomeSolid,
  FireIcon as FireSolid,
  PlayIcon as PlaySolid,
  ClockIcon as ClockSolid,
  BookmarkIcon as BookmarkSolid
} from '@heroicons/react/24/solid';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainItems = [
    { 
      name: 'Home', 
      path: '/', 
      icon: HomeIcon, 
      activeIcon: HomeSolid 
    },
    { 
      name: 'Trending', 
      path: '/feed/trending', 
      icon: FireIcon, 
      activeIcon: FireSolid 
    },
    { 
      name: 'Subscriptions', 
      path: '/feed/subscriptions', 
      icon: PlayIcon, 
      activeIcon: PlaySolid 
    }
  ];

  const libraryItems = [
    { 
      name: 'Library', 
      path: '/feed/library', 
      icon: BookmarkIcon, 
      activeIcon: BookmarkSolid 
    },
    { 
      name: 'History', 
      path: '/feed/history', 
      icon: ClockIcon, 
      activeIcon: ClockSolid 
    }
  ];

  const subscriptions = [
    { name: 'Tech Channel', avatar: '🔧', subscribers: '2.1M' },
    { name: 'Music Hub', avatar: '🎵', subscribers: '5.3M' },
    { name: 'Gaming World', avatar: '🎮', subscribers: '1.8M' },
    { name: 'Cooking Master', avatar: '👨‍🍳', subscribers: '3.2M' },
    { name: 'Travel Vlog', avatar: '✈️', subscribers: '890K' }
  ];

  const moreItems = [
    { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
    { name: 'Help', path: '/help', icon: QuestionMarkCircleIcon },
    { name: 'Send feedback', path: '/feedback', icon: FlagIcon }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className={`fixed left-0 top-16 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      <div className="overflow-y-auto h-full pb-20">
        {/* Main navigation */}
        <div className="py-2">
          {mainItems.map((item) => {
            const Icon = isActive(item.path) ? item.activeIcon : item.icon;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`sidebar-item w-full ${isActive(item.path) ? 'active' : ''}`}
              >
                <Icon className="w-6 h-6 mr-3" />
                {isOpen && <span>{item.name}</span>}
              </button>
            );
          })}
        </div>

        {isOpen && (
          <>
            {/* Divider */}
            <hr className="my-2 border-gray-200" />

            {/* Library */}
            <div className="py-2">
              {libraryItems.map((item) => {
                const Icon = isActive(item.path) ? item.activeIcon : item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => navigate(item.path)}
                    className={`sidebar-item w-full ${isActive(item.path) ? 'active' : ''}`}
                  >
                    <Icon className="w-6 h-6 mr-3" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <hr className="my-2 border-gray-200" />

            {/* Subscriptions */}
            <div className="py-2">
              <div className="px-4 py-2 text-sm font-medium text-gray-900 uppercase tracking-wide">
                Subscriptions
              </div>
              {subscriptions.map((sub) => (
                <button
                  key={sub.name}
                  onClick={() => navigate(`/channel/${sub.name.toLowerCase().replace(' ', '-')}`)}
                  className="sidebar-item w-full"
                >
                  <div className="w-6 h-6 mr-3 rounded-full bg-gray-200 flex items-center justify-center text-sm">
                    {sub.avatar}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{sub.name}</div>
                    <div className="text-xs text-gray-500">{sub.subscribers} subscribers</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Divider */}
            <hr className="my-2 border-gray-200" />

            {/* More */}
            <div className="py-2">
              <div className="px-4 py-2 text-sm font-medium text-gray-900 uppercase tracking-wide">
                More from YouTube
              </div>
              {moreItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`sidebar-item w-full ${isActive(item.path) ? 'active' : ''}`}
                >
                  <item.icon className="w-6 h-6 mr-3" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 py-4 text-xs text-gray-500 space-y-1">
              <div>About Press Copyright</div>
              <div>Contact us Creators</div>
              <div>Advertise Developers</div>
              <div className="pt-2">Terms Privacy Policy & Safety</div>
              <div>How YouTube works</div>
              <div>Test new features</div>
              <div className="pt-2 text-gray-400">© 2024 YouTube Clone</div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;