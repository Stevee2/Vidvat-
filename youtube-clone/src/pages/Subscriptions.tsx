import React, { useState } from 'react';
import VideoCard from '../components/VideoCard';

const Subscriptions: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'today', label: 'Today' },
    { id: 'continue', label: 'Continue watching' },
    { id: 'unwatched', label: 'Unwatched' },
    { id: 'live', label: 'Live' }
  ];

  const subscriptionVideos = [
    {
      id: '1',
      title: 'Building a Modern Web App with React and TypeScript',
      channel: 'Tech Channel',
      views: '125K views',
      timestamp: '2 hours ago',
      duration: '15:42',
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+TypeScript',
      channelAvatar: '🔧',
      isNew: true
    },
    {
      id: '2',
      title: 'Amazing Piano Performance - Classical Music Medley',
      channel: 'Music Hub',
      views: '2.3M views',
      timestamp: '4 hours ago',
      duration: '8:15',
      thumbnail: 'https://via.placeholder.com/320x180/dc2626/ffffff?text=Piano+Music',
      channelAvatar: '🎵',
      isNew: true
    },
    {
      id: '3',
      title: 'Epic Gaming Montage - Best Plays of 2024',
      channel: 'Gaming World',
      views: '623K views',
      timestamp: '6 hours ago',
      duration: '9:17',
      thumbnail: 'https://via.placeholder.com/320x180/065f46/ffffff?text=Gaming+Montage',
      channelAvatar: '🎮',
      isNew: true
    },
    {
      id: '4',
      title: 'Healthy Breakfast Ideas for Busy Mornings',
      channel: 'Cooking Master',
      views: '234K views',
      timestamp: '8 hours ago',
      duration: '11:22',
      thumbnail: 'https://via.placeholder.com/320x180/c2410c/ffffff?text=Healthy+Breakfast',
      channelAvatar: '👨‍🍳',
      isNew: false
    },
    {
      id: '5',
      title: 'Exploring Hidden Gems in Tokyo - Travel Vlog',
      channel: 'Travel Vlog',
      views: '312K views',
      timestamp: '12 hours ago',
      duration: '18:45',
      thumbnail: 'https://via.placeholder.com/320x180/7c3aed/ffffff?text=Tokyo+Travel',
      channelAvatar: '✈️',
      isNew: false
    },
    {
      id: '6',
      title: 'The Future of AI and Machine Learning Explained',
      channel: 'Tech Channel',
      views: '89K views',
      timestamp: '1 day ago',
      duration: '22:10',
      thumbnail: 'https://via.placeholder.com/320x180/1f2937/ffffff?text=AI+Future',
      channelAvatar: '🔧',
      isNew: false
    }
  ];

  const subscribedChannels = [
    { name: 'Tech Channel', avatar: '🔧', hasNewVideo: true },
    { name: 'Music Hub', avatar: '🎵', hasNewVideo: true },
    { name: 'Gaming World', avatar: '🎮', hasNewVideo: true },
    { name: 'Cooking Master', avatar: '👨‍🍳', hasNewVideo: false },
    { name: 'Travel Vlog', avatar: '✈️', hasNewVideo: false }
  ];

  const filteredVideos = () => {
    switch (filter) {
      case 'today':
        return subscriptionVideos.filter(video => 
          video.timestamp.includes('hours ago') || video.timestamp.includes('hour ago')
        );
      case 'unwatched':
        return subscriptionVideos.filter(video => video.isNew);
      case 'live':
        return []; // No live videos in mock data
      default:
        return subscriptionVideos;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Subscriptions</h1>
        <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
          Manage
        </button>
      </div>

      {/* Subscribed channels row */}
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Your channels</h2>
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {subscribedChannels.map((channel) => (
            <div key={channel.name} className="flex-shrink-0 text-center cursor-pointer group">
              <div className="relative">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-xl group-hover:bg-gray-300 transition-colors">
                  {channel.avatar}
                </div>
                {channel.hasNewVideo && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-youtube-red rounded-full border-2 border-white"></div>
                )}
              </div>
              <p className="text-xs text-gray-700 mt-2 max-w-16 truncate">
                {channel.name}
              </p>
            </div>
          ))}
          <div className="flex-shrink-0 text-center cursor-pointer group">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-xl group-hover:bg-gray-200 transition-colors border-2 border-dashed border-gray-300">
              <span className="text-gray-400">+</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Browse</p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setFilter(option.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              filter === option.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white hover:bg-opacity-50'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Videos */}
      <div className="space-y-6">
        {filter === 'live' && filteredVideos().length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📺</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No live streams</h3>
            <p className="text-gray-600">None of your subscribed channels are currently live.</p>
          </div>
        ) : filteredVideos().length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📹</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No videos found</h3>
            <p className="text-gray-600">Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <>
            {/* Today's videos */}
            {filter === 'all' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Today</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
                  {subscriptionVideos
                    .filter(video => video.timestamp.includes('hours ago'))
                    .map((video) => (
                      <div key={video.id} className="relative">
                        <VideoCard video={video} />
                        {video.isNew && (
                          <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                            New
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Earlier videos */}
            {filter === 'all' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Earlier</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {subscriptionVideos
                    .filter(video => !video.timestamp.includes('hours ago'))
                    .map((video) => (
                      <VideoCard key={video.id} video={video} />
                    ))}
                </div>
              </div>
            )}

            {/* Filtered results */}
            {filter !== 'all' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredVideos().map((video) => (
                  <div key={video.id} className="relative">
                    <VideoCard video={video} />
                    {video.isNew && filter === 'unwatched' && (
                      <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                        New
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Load more */}
      {filteredVideos().length > 0 && (
        <div className="flex justify-center mt-8">
          <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors">
            Load more videos
          </button>
        </div>
      )}
    </div>
  );
};

export default Subscriptions;