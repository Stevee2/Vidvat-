import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import VideoCard from '../components/VideoCard';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [uploadDate, setUploadDate] = useState('any');
  const [duration, setDuration] = useState('any');

  const query = searchParams.get('search_query') || '';

  const searchResults = [
    {
      id: '1',
      title: 'React TypeScript Tutorial - Complete Guide for Beginners',
      channel: 'Tech Channel',
      views: '125K views',
      timestamp: '2 days ago',
      duration: '15:42',
      thumbnail: 'https://via.placeholder.com/320x180/4f46e5/ffffff?text=React+TypeScript',
      channelAvatar: '🔧',
      description: 'Learn React with TypeScript from scratch. This comprehensive tutorial covers everything you need to know...'
    },
    {
      id: '2',
      title: 'Advanced React Patterns and Best Practices',
      channel: 'Code Academy',
      views: '89K views',
      timestamp: '1 week ago',
      duration: '22:15',
      thumbnail: 'https://via.placeholder.com/320x180/059669/ffffff?text=Advanced+React',
      channelAvatar: '📚',
      description: 'Master advanced React patterns including compound components, render props, and custom hooks...'
    },
    {
      id: '3',
      title: 'TypeScript for React Developers - Complete Course',
      channel: 'Dev Masters',
      views: '234K views',
      timestamp: '3 days ago',
      duration: '45:30',
      thumbnail: 'https://via.placeholder.com/320x180/dc2626/ffffff?text=TypeScript+Course',
      channelAvatar: '⚡',
      description: 'Everything you need to know about using TypeScript with React. Covers types, interfaces, and more...'
    },
    {
      id: '4',
      title: 'React Hooks Explained - useState, useEffect, and Custom Hooks',
      channel: 'Tech Channel',
      views: '156K views',
      timestamp: '5 days ago',
      duration: '18:22',
      thumbnail: 'https://via.placeholder.com/320x180/7c3aed/ffffff?text=React+Hooks',
      channelAvatar: '🔧',
      description: 'Deep dive into React Hooks with practical examples and best practices for modern React development...'
    }
  ];

  const filterOptions = {
    sortBy: [
      { value: 'relevance', label: 'Relevance' },
      { value: 'upload_date', label: 'Upload date' },
      { value: 'view_count', label: 'View count' },
      { value: 'rating', label: 'Rating' }
    ],
    uploadDate: [
      { value: 'any', label: 'Any time' },
      { value: 'hour', label: 'Last hour' },
      { value: 'today', label: 'Today' },
      { value: 'week', label: 'This week' },
      { value: 'month', label: 'This month' },
      { value: 'year', label: 'This year' }
    ],
    duration: [
      { value: 'any', label: 'Any duration' },
      { value: 'short', label: 'Under 4 minutes' },
      { value: 'medium', label: '4-20 minutes' },
      { value: 'long', label: 'Over 20 minutes' }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Search info and filters */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-gray-600 mb-1">
            About {searchResults.length * 1000} results for
          </p>
          <h1 className="text-xl font-medium text-gray-900">"{query}"</h1>
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
        >
          <AdjustmentsHorizontalIcon className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {filterOptions.sortBy.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Upload date
            </label>
            <select
              value={uploadDate}
              onChange={(e) => setUploadDate(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {filterOptions.uploadDate.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {filterOptions.duration.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Search results */}
      <div className="space-y-4">
        {searchResults.map((video) => (
          <div key={video.id} className="flex space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-60 h-36 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-2 hover:text-blue-600 cursor-pointer transition-colors">
                {video.title}
              </h3>
              <div className="text-sm text-gray-600 mb-2">
                {video.views} • {video.timestamp}
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">
                  {video.channelAvatar}
                </div>
                <span className="text-sm text-gray-700 hover:text-gray-900 cursor-pointer transition-colors">
                  {video.channel}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Load more */}
      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors">
          Show more results
        </button>
      </div>
    </div>
  );
};

export default Search;