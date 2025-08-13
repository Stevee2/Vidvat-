import React, { useState } from 'react';
import VideoCard from '../components/VideoCard';
import CategoryFilter from '../components/CategoryFilter';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All', 'Music', 'Gaming', 'News', 'Sports', 'Entertainment', 'Education',
    'Science & Technology', 'Travel', 'Cooking', 'Fashion', 'Comedy'
  ];

  const mockVideos = [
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
      title: 'Amazing Piano Performance - Classical Music Medley',
      channel: 'Music Hub',
      views: '2.3M views',
      timestamp: '1 week ago',
      duration: '8:15',
      thumbnail: 'https://via.placeholder.com/320x180/dc2626/ffffff?text=Piano+Music',
      channelAvatar: '🎵'
    },
    {
      id: '3',
      title: 'Top 10 Gaming Moments That Broke the Internet',
      channel: 'Gaming World',
      views: '856K views',
      timestamp: '3 days ago',
      duration: '12:33',
      thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=Gaming+Moments',
      channelAvatar: '🎮'
    },
    {
      id: '4',
      title: 'How to Cook Perfect Pasta Every Time - Chef\'s Secret',
      channel: 'Cooking Master',
      views: '445K views',
      timestamp: '5 days ago',
      duration: '6:28',
      thumbnail: 'https://via.placeholder.com/320x180/ea580c/ffffff?text=Cooking+Pasta',
      channelAvatar: '👨‍🍳'
    },
    {
      id: '5',
      title: 'Exploring Hidden Gems in Tokyo - Travel Vlog',
      channel: 'Travel Vlog',
      views: '312K views',
      timestamp: '1 day ago',
      duration: '18:45',
      thumbnail: 'https://via.placeholder.com/320x180/7c3aed/ffffff?text=Tokyo+Travel',
      channelAvatar: '✈️'
    },
    {
      id: '6',
      title: 'The Future of AI and Machine Learning Explained',
      channel: 'Tech Channel',
      views: '89K views',
      timestamp: '4 hours ago',
      duration: '22:10',
      thumbnail: 'https://via.placeholder.com/320x180/1f2937/ffffff?text=AI+Future',
      channelAvatar: '🔧'
    },
    {
      id: '7',
      title: 'Relaxing Jazz Music for Study and Work',
      channel: 'Music Hub',
      views: '1.8M views',
      timestamp: '2 weeks ago',
      duration: '45:30',
      thumbnail: 'https://via.placeholder.com/320x180/991b1b/ffffff?text=Jazz+Music',
      channelAvatar: '🎵'
    },
    {
      id: '8',
      title: 'Epic Gaming Montage - Best Plays of 2024',
      channel: 'Gaming World',
      views: '623K views',
      timestamp: '6 days ago',
      duration: '9:17',
      thumbnail: 'https://via.placeholder.com/320x180/065f46/ffffff?text=Gaming+Montage',
      channelAvatar: '🎮'
    },
    {
      id: '9',
      title: 'Healthy Breakfast Ideas for Busy Mornings',
      channel: 'Cooking Master',
      views: '234K views',
      timestamp: '1 week ago',
      duration: '11:22',
      thumbnail: 'https://via.placeholder.com/320x180/c2410c/ffffff?text=Healthy+Breakfast',
      channelAvatar: '👨‍🍳'
    },
    {
      id: '10',
      title: 'Sunset Timelapse from Mountain Peak',
      channel: 'Travel Vlog',
      views: '567K views',
      timestamp: '3 days ago',
      duration: '4:15',
      thumbnail: 'https://via.placeholder.com/320x180/6366f1/ffffff?text=Sunset+Timelapse',
      channelAvatar: '✈️'
    },
    {
      id: '11',
      title: 'JavaScript Tips Every Developer Should Know',
      channel: 'Tech Channel',
      views: '178K views',
      timestamp: '1 day ago',
      duration: '14:33',
      thumbnail: 'https://via.placeholder.com/320x180/374151/ffffff?text=JavaScript+Tips',
      channelAvatar: '🔧'
    },
    {
      id: '12',
      title: 'Lo-fi Hip Hop Beats for Coding and Relaxation',
      channel: 'Music Hub',
      views: '3.2M views',
      timestamp: '1 month ago',
      duration: '60:00',
      thumbnail: 'https://via.placeholder.com/320x180/7f1d1d/ffffff?text=Lo-fi+Beats',
      channelAvatar: '🎵'
    }
  ];

  const filteredVideos = selectedCategory === 'All' 
    ? mockVideos 
    : mockVideos.filter(video => {
        // Simple filtering logic based on channel names
        const categoryMap: { [key: string]: string[] } = {
          'Music': ['Music Hub'],
          'Gaming': ['Gaming World'],
          'Science & Technology': ['Tech Channel'],
          'Cooking': ['Cooking Master'],
          'Travel': ['Travel Vlog']
        };
        return categoryMap[selectedCategory]?.includes(video.channel);
      });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Category Filter */}
      <CategoryFilter 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors">
          Load More Videos
        </button>
      </div>
    </div>
  );
};

export default Home;