import React, { useState } from 'react';
import { ClockIcon, BookmarkIcon, PlayIcon, HeartIcon } from '@heroicons/react/24/outline';
import VideoCard from '../components/VideoCard';

const Library: React.FC = () => {
  const [activeSection, setActiveSection] = useState('recent');

  const recentVideos = [
    {
      id: '1',
      title: 'Building a Modern Web App with React and TypeScript',
      channel: 'Tech Channel',
      views: '125K views',
      timestamp: '2 days ago',
      duration: '15:42',
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+TypeScript',
      channelAvatar: '🔧',
      watchedPercentage: 75
    },
    {
      id: '2',
      title: 'Amazing Piano Performance - Classical Music Medley',
      channel: 'Music Hub',
      views: '2.3M views',
      timestamp: '1 week ago',
      duration: '8:15',
      thumbnail: 'https://via.placeholder.com/320x180/dc2626/ffffff?text=Piano+Music',
      channelAvatar: '🎵',
      watchedPercentage: 100
    }
  ];

  const playlists = [
    {
      id: '1',
      title: 'Watch Later',
      videoCount: 23,
      thumbnail: 'https://via.placeholder.com/320x180/6b7280/ffffff?text=Watch+Later',
      isDefault: true,
      icon: ClockIcon
    },
    {
      id: '2',
      title: 'Liked Videos',
      videoCount: 156,
      thumbnail: 'https://via.placeholder.com/320x180/ef4444/ffffff?text=Liked+Videos',
      isDefault: true,
      icon: HeartIcon
    },
    {
      id: '3',
      title: 'React Tutorials',
      videoCount: 12,
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+Tutorials',
      isDefault: false,
      lastUpdated: '2 days ago'
    },
    {
      id: '4',
      title: 'Cooking Recipes',
      videoCount: 8,
      thumbnail: 'https://via.placeholder.com/320x180/c2410c/ffffff?text=Cooking+Recipes',
      isDefault: false,
      lastUpdated: '1 week ago'
    }
  ];

  const watchHistory = [
    {
      id: '1',
      title: 'JavaScript Tips Every Developer Should Know',
      channel: 'Tech Channel',
      views: '178K views',
      timestamp: '2 hours ago',
      duration: '14:33',
      thumbnail: 'https://via.placeholder.com/320x180/374151/ffffff?text=JavaScript+Tips',
      channelAvatar: '🔧',
      watchedAt: 'Today at 2:30 PM'
    },
    {
      id: '2',
      title: 'Relaxing Jazz Music for Study and Work',
      channel: 'Music Hub',
      views: '1.8M views',
      timestamp: '2 weeks ago',
      duration: '45:30',
      thumbnail: 'https://via.placeholder.com/320x180/991b1b/ffffff?text=Jazz+Music',
      channelAvatar: '🎵',
      watchedAt: 'Yesterday at 9:15 AM'
    },
    {
      id: '3',
      title: 'Epic Gaming Montage - Best Plays of 2024',
      channel: 'Gaming World',
      views: '623K views',
      timestamp: '6 days ago',
      duration: '9:17',
      thumbnail: 'https://via.placeholder.com/320x180/065f46/ffffff?text=Gaming+Montage',
      channelAvatar: '🎮',
      watchedAt: 'Dec 10 at 7:45 PM'
    }
  ];

  const libraryStats = {
    totalWatchTime: '2,847 hours',
    videosWatched: '1,234 videos',
    playlistsCreated: '15 playlists',
    subscriptions: '47 channels'
  };

  const quickActions = [
    { name: 'History', icon: ClockIcon, count: watchHistory.length, action: () => setActiveSection('history') },
    { name: 'Watch later', icon: BookmarkIcon, count: 23, action: () => {} },
    { name: 'Playlists', icon: PlayIcon, count: playlists.length, action: () => setActiveSection('playlists') },
    { name: 'Liked videos', icon: HeartIcon, count: 156, action: () => {} }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Library</h1>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>Total watch time: {libraryStats.totalWatchTime}</span>
          <button className="text-blue-600 hover:text-blue-800 transition-colors">
            Manage
          </button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action) => (
          <button
            key={action.name}
            onClick={action.action}
            className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow text-left group"
          >
            <div className="flex items-center space-x-3">
              <action.icon className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
              <div>
                <h3 className="font-medium text-gray-900">{action.name}</h3>
                <p className="text-sm text-gray-600">{action.count} items</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Section tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
        {[
          { id: 'recent', label: 'Recently watched' },
          { id: 'playlists', label: 'Playlists' },
          { id: 'history', label: 'History' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeSection === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white hover:bg-opacity-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content sections */}
      <div className="space-y-8">
        {activeSection === 'recent' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Recently watched</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {recentVideos.map((video) => (
                <div key={video.id} className="relative">
                  <VideoCard video={video} />
                  {/* Progress bar */}
                  <div className="absolute bottom-16 left-0 right-0 h-1 bg-gray-200 mx-3 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-youtube-red transition-all duration-300"
                      style={{ width: `${video.watchedPercentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'playlists' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Your playlists</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition-colors">
                New playlist
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {playlists.map((playlist) => (
                <div key={playlist.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <div className="relative">
                    <img
                      src={playlist.thumbnail}
                      alt={playlist.title}
                      className="w-full aspect-video object-cover"
                    />
                    {playlist.isDefault && playlist.icon && (
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                        <playlist.icon className="w-12 h-12 text-white" />
                      </div>
                    )}
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      {playlist.videoCount} videos
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-gray-900 mb-1">{playlist.title}</h3>
                    {playlist.lastUpdated && (
                      <p className="text-xs text-gray-600">Updated {playlist.lastUpdated}</p>
                    )}
                    {playlist.isDefault && (
                      <p className="text-xs text-gray-600">Auto-generated playlist</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'history' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Watch history</h2>
              <div className="flex items-center space-x-4">
                <button className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
                  Search history
                </button>
                <button className="text-sm text-red-600 hover:text-red-800 transition-colors">
                  Clear all
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {watchHistory.map((video) => (
                <div key={video.id} className="flex space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-48 h-28 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-1 hover:text-blue-600 cursor-pointer transition-colors">
                      {video.title}
                    </h3>
                    <div className="text-sm text-gray-600 mb-1">
                      {video.channel} • {video.views} • {video.timestamp}
                    </div>
                    <div className="text-xs text-gray-500">
                      Watched {video.watchedAt}
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors">
                Show more
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;