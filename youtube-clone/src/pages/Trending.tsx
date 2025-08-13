import React, { useState } from 'react';
import VideoCard from '../components/VideoCard';

const Trending: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('now');

  const categories = [
    { id: 'now', label: 'Now', icon: '🔥' },
    { id: 'music', label: 'Music', icon: '🎵' },
    { id: 'gaming', label: 'Gaming', icon: '🎮' },
    { id: 'movies', label: 'Movies', icon: '🎬' }
  ];

  const trendingVideos = {
    now: [
      {
        id: '1',
        title: 'Breaking: Major Tech Announcement Changes Everything',
        channel: 'Tech News',
        views: '2.3M views',
        timestamp: '2 hours ago',
        duration: '8:45',
        thumbnail: 'https://via.placeholder.com/320x180/dc2626/ffffff?text=Breaking+News',
        channelAvatar: '📺'
      },
      {
        id: '2',
        title: 'Viral Dance Challenge Takes Over Social Media',
        channel: 'Trending Now',
        views: '5.7M views',
        timestamp: '4 hours ago',
        duration: '3:22',
        thumbnail: 'https://via.placeholder.com/320x180/7c3aed/ffffff?text=Dance+Challenge',
        channelAvatar: '💃'
      },
      {
        id: '3',
        title: 'Celebrity Interview Goes Unexpectedly Viral',
        channel: 'Entertainment Tonight',
        views: '1.8M views',
        timestamp: '6 hours ago',
        duration: '12:15',
        thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=Celebrity+Interview',
        channelAvatar: '⭐'
      }
    ],
    music: [
      {
        id: '4',
        title: 'New Album Release - Artist Breaks Streaming Records',
        channel: 'Music Central',
        views: '4.2M views',
        timestamp: '1 day ago',
        duration: '4:33',
        thumbnail: 'https://via.placeholder.com/320x180/991b1b/ffffff?text=New+Album',
        channelAvatar: '🎵'
      },
      {
        id: '5',
        title: 'Behind the Scenes: Music Video Production',
        channel: 'Music Hub',
        views: '856K views',
        timestamp: '2 days ago',
        duration: '15:20',
        thumbnail: 'https://via.placeholder.com/320x180/7f1d1d/ffffff?text=Music+Video+BTS',
        channelAvatar: '🎵'
      }
    ],
    gaming: [
      {
        id: '6',
        title: 'World Record Speedrun - Incredible Gaming Achievement',
        channel: 'Gaming World',
        views: '3.1M views',
        timestamp: '1 day ago',
        duration: '25:47',
        thumbnail: 'https://via.placeholder.com/320x180/065f46/ffffff?text=World+Record',
        channelAvatar: '🎮'
      },
      {
        id: '7',
        title: 'New Game Release - First Look and Review',
        channel: 'Game Reviews',
        views: '1.2M views',
        timestamp: '3 days ago',
        duration: '18:33',
        thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=New+Game',
        channelAvatar: '🎯'
      }
    ],
    movies: [
      {
        id: '8',
        title: 'Blockbuster Movie Trailer Breaks Internet',
        channel: 'Movie Trailers',
        views: '8.9M views',
        timestamp: '1 day ago',
        duration: '2:45',
        thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=Movie+Trailer',
        channelAvatar: '🎬'
      },
      {
        id: '9',
        title: 'Behind the Scenes: Movie Magic Revealed',
        channel: 'Film Studio',
        views: '2.4M views',
        timestamp: '2 days ago',
        duration: '22:18',
        thumbnail: 'https://via.placeholder.com/320x180/6366f1/ffffff?text=Movie+BTS',
        channelAvatar: '🎭'
      }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <span className="text-2xl">🔥</span>
        <h1 className="text-2xl font-bold text-gray-900">Trending</h1>
      </div>

      {/* Category tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white hover:bg-opacity-50'
            }`}
          >
            <span>{category.icon}</span>
            <span>{category.label}</span>
          </button>
        ))}
      </div>

      {/* Trending videos */}
      <div className="space-y-6">
        {selectedCategory === 'now' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending right now</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trendingVideos.now.map((video, index) => (
                <div key={video.id} className="relative">
                  <VideoCard video={video} />
                  <div className="absolute top-2 left-2 bg-youtube-red text-white text-xs px-2 py-1 rounded-full font-medium">
                    #{index + 1} Trending
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedCategory === 'music' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending in Music</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trendingVideos.music.map((video, index) => (
                <div key={video.id} className="relative">
                  <VideoCard video={video} />
                  <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                    #{index + 1} Music
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedCategory === 'gaming' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending in Gaming</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trendingVideos.gaming.map((video, index) => (
                <div key={video.id} className="relative">
                  <VideoCard video={video} />
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                    #{index + 1} Gaming
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedCategory === 'movies' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending in Movies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {trendingVideos.movies.map((video, index) => (
                <div key={video.id} className="relative">
                  <VideoCard video={video} />
                  <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                    #{index + 1} Movies
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Additional trending sections */}
      <div className="mt-12 space-y-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending creators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {['Tech Guru', 'Music Maker', 'Game Master'].map((creator, index) => (
              <div key={creator} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-lg">
                    {['🧑‍💻', '🎤', '🎮'][index]}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{creator}</h3>
                    <p className="text-sm text-gray-600">{(index + 1) * 500}K subscribers</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trending;