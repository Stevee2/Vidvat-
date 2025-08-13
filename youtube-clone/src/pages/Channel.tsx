import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { BellIcon, ShareIcon } from '@heroicons/react/24/outline';
import VideoCard from '../components/VideoCard';

const Channel: React.FC = () => {
  const { channelId } = useParams<{ channelId: string }>();
  const [activeTab, setActiveTab] = useState('videos');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const channelData = {
    name: 'Tech Channel',
    handle: '@techchannel',
    subscribers: '2.1M subscribers',
    videoCount: '1,234 videos',
    description: 'Welcome to Tech Channel! We create high-quality tutorials on web development, programming, and the latest in technology. Subscribe for weekly content!',
    avatar: '🔧',
    banner: 'https://via.placeholder.com/1280x320/4f46e5/ffffff?text=Tech+Channel+Banner',
    joined: 'Joined Jan 15, 2020',
    location: 'San Francisco, CA',
    links: ['techchannel.com', 'twitter.com/techchannel']
  };

  const channelVideos = [
    {
      id: '1',
      title: 'Building a Modern Web App with React and TypeScript',
      channel: 'Tech Channel',
      views: '125K views',
      timestamp: '2 days ago',
      duration: '15:42',
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+TypeScript',
      channelAvatar: '🔧'
    },
    {
      id: '2',
      title: 'Advanced React Patterns and Best Practices',
      channel: 'Tech Channel',
      views: '89K views',
      timestamp: '1 week ago',
      duration: '22:15',
      thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=Advanced+React',
      channelAvatar: '🔧'
    },
    {
      id: '3',
      title: 'JavaScript Tips Every Developer Should Know',
      channel: 'Tech Channel',
      views: '178K views',
      timestamp: '2 weeks ago',
      duration: '14:33',
      thumbnail: 'https://via.placeholder.com/320x180/374151/ffffff?text=JavaScript+Tips',
      channelAvatar: '🔧'
    }
  ];

  const playlists = [
    {
      id: '1',
      title: 'React Complete Course',
      videoCount: 15,
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+Course',
      lastUpdated: '2 days ago'
    },
    {
      id: '2',
      title: 'JavaScript Fundamentals',
      videoCount: 23,
      thumbnail: 'https://via.placeholder.com/320x180/374151/ffffff?text=JS+Fundamentals',
      lastUpdated: '1 week ago'
    },
    {
      id: '3',
      title: 'Web Development Projects',
      videoCount: 8,
      thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=Web+Projects',
      lastUpdated: '3 days ago'
    }
  ];

  const tabs = [
    { id: 'videos', label: 'Videos', count: channelVideos.length },
    { id: 'playlists', label: 'Playlists', count: playlists.length },
    { id: 'community', label: 'Community' },
    { id: 'about', label: 'About' }
  ];

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Channel Banner */}
      <div className="relative rounded-lg overflow-hidden mb-6">
        <img
          src={channelData.banner}
          alt={`${channelData.name} banner`}
          className="w-full h-32 sm:h-48 lg:h-64 object-cover"
        />
      </div>

      {/* Channel Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
        <div className="w-20 h-20 sm:w-32 sm:h-32 bg-gray-200 rounded-full flex items-center justify-center text-2xl sm:text-4xl flex-shrink-0">
          {channelData.avatar}
        </div>
        
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
            {channelData.name}
          </h1>
          <div className="text-sm text-gray-600 space-y-1">
            <p>{channelData.handle}</p>
            <p>{channelData.subscribers} • {channelData.videoCount}</p>
            <p className="max-w-2xl">{channelData.description}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleSubscribe}
            className={`flex items-center space-x-2 px-6 py-2 rounded-full font-medium transition-colors ${
              isSubscribed
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                : 'bg-youtube-red text-white hover:bg-red-600'
            }`}
          >
            <BellIcon className="w-4 h-4" />
            <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
          </button>
          <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
            <ShareIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count && (
                <span className="ml-2 text-xs text-gray-400">({tab.count})</span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {channelVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}

        {activeTab === 'playlists' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {playlists.map((playlist) => (
              <div key={playlist.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="relative">
                  <img
                    src={playlist.thumbnail}
                    alt={playlist.title}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {playlist.videoCount} videos
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 mb-1">{playlist.title}</h3>
                  <p className="text-xs text-gray-600">Updated {playlist.lastUpdated}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'community' && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💬</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No community posts yet</h3>
            <p className="text-gray-600">This channel hasn't posted to the Community tab yet.</p>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-4xl space-y-8">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed">{channelData.description}</p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Channel details</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex">
                  <span className="w-24 font-medium">Joined:</span>
                  <span>{channelData.joined}</span>
                </div>
                <div className="flex">
                  <span className="w-24 font-medium">Location:</span>
                  <span>{channelData.location}</span>
                </div>
                <div className="flex">
                  <span className="w-24 font-medium">Subscribers:</span>
                  <span>{channelData.subscribers}</span>
                </div>
                <div className="flex">
                  <span className="w-24 font-medium">Videos:</span>
                  <span>{channelData.videoCount}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Links</h3>
              <div className="space-y-2">
                {channelData.links.map((link, index) => (
                  <a
                    key={index}
                    href={`https://${link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Channel;