import React, { useState } from 'react';
import { PencilIcon, CameraIcon } from '@heroicons/react/24/outline';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    handle: '@johndoe',
    bio: 'Content creator passionate about technology and education. Sharing knowledge through engaging videos.',
    location: 'San Francisco, CA',
    website: 'https://johndoe.com',
    avatar: '👤',
    banner: 'https://via.placeholder.com/1200x300/4f46e5/ffffff?text=Profile+Banner'
  });

  const [tempData, setTempData] = useState(profileData);

  const stats = {
    subscribers: '47.2K',
    videos: '156',
    views: '2.3M',
    joined: 'Jan 15, 2020'
  };

  const recentActivity = [
    {
      type: 'video',
      title: 'Uploaded "Building a Modern Web App with React"',
      timestamp: '2 hours ago',
      thumbnail: 'https://via.placeholder.com/80x45/4f46e5/ffffff?text=Video'
    },
    {
      type: 'comment',
      title: 'Commented on "JavaScript Tips for Beginners"',
      timestamp: '5 hours ago',
      thumbnail: 'https://via.placeholder.com/80x45/059669/ffffff?text=Comment'
    },
    {
      type: 'like',
      title: 'Liked "Advanced React Patterns"',
      timestamp: '1 day ago',
      thumbnail: 'https://via.placeholder.com/80x45/dc2626/ffffff?text=Like'
    }
  ];

  const handleSave = () => {
    setProfileData(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(profileData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
        {/* Banner */}
        <div className="relative h-48 bg-gradient-to-r from-blue-500 to-purple-600">
          <img
            src={profileData.banner}
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
          {isEditing && (
            <button className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-opacity">
              <CameraIcon className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="relative -mt-12 mb-4">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-3xl border-4 border-white">
              {profileData.avatar}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                <CameraIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={tempData.name}
                    onChange={(e) => setTempData(prev => ({ ...prev, name: e.target.value }))}
                    className="text-2xl font-bold bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={tempData.handle}
                    onChange={(e) => setTempData(prev => ({ ...prev, handle: e.target.value }))}
                    className="text-gray-600 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">{profileData.name}</h1>
                  <p className="text-gray-600">{profileData.handle}</p>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  >
                    Save
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <PencilIcon className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{stats.subscribers}</div>
              <div className="text-sm text-gray-600">Subscribers</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{stats.videos}</div>
              <div className="text-sm text-gray-600">Videos</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{stats.views}</div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">4.8</div>
              <div className="text-sm text-gray-600">Rating</div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4">
            {isEditing ? (
              <textarea
                value={tempData.bio}
                onChange={(e) => setTempData(prev => ({ ...prev, bio: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Tell people about yourself..."
              />
            ) : (
              <p className="text-gray-700">{profileData.bio}</p>
            )}
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <strong>Location:</strong> {isEditing ? (
                <input
                  type="text"
                  value={tempData.location}
                  onChange={(e) => setTempData(prev => ({ ...prev, location: e.target.value }))}
                  className="ml-2 border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                />
              ) : (
                profileData.location
              )}
            </div>
            <div>
              <strong>Website:</strong> {isEditing ? (
                <input
                  type="url"
                  value={tempData.website}
                  onChange={(e) => setTempData(prev => ({ ...prev, website: e.target.value }))}
                  className="ml-2 border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                />
              ) : (
                <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 ml-2">
                  {profileData.website}
                </a>
              )}
            </div>
            <div>
              <strong>Email:</strong> {profileData.email}
            </div>
            <div>
              <strong>Joined:</strong> {stats.joined}
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <img
                  src={activity.thumbnail}
                  alt=""
                  className="w-12 h-7 rounded object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-sm text-blue-600 hover:text-blue-800 transition-colors">
            View all activity
          </button>
        </div>

        {/* Account Settings Quick Access */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Settings</h2>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Privacy Settings</div>
              <div className="text-sm text-gray-600">Manage who can see your content</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Notifications</div>
              <div className="text-sm text-gray-600">Control your notification preferences</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Channel Settings</div>
              <div className="text-sm text-gray-600">Customize your channel appearance</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Monetization</div>
              <div className="text-sm text-gray-600">Manage your earnings and payments</div>
            </button>
          </div>
        </div>

        {/* Analytics Overview */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Analytics Overview</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Views (last 28 days)</span>
              <span className="font-semibold text-gray-900">45.2K</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Watch time (hours)</span>
              <span className="font-semibold text-gray-900">1,234</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Subscribers gained</span>
              <span className="font-semibold text-green-600">+127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Revenue</span>
              <span className="font-semibold text-gray-900">$892.45</span>
            </div>
          </div>
          <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            View Full Analytics
          </button>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl mb-2">🏆</div>
              <div className="text-sm font-medium text-gray-900">Creator Award</div>
              <div className="text-xs text-gray-600">10K Subscribers</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">📈</div>
              <div className="text-sm font-medium text-gray-900">Trending Video</div>
              <div className="text-xs text-gray-600">1M+ Views</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">⭐</div>
              <div className="text-sm font-medium text-gray-900">Top Rated</div>
              <div className="text-xs text-gray-600">4.8+ Rating</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-sm font-medium text-gray-900">Consistent</div>
              <div className="text-xs text-gray-600">100+ Videos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;