import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  HandThumbUpIcon,
  HandThumbDownIcon,
  ShareIcon,
  BookmarkIcon,
  EllipsisHorizontalIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import VideoCard from '../components/VideoCard';

const VideoPlayer: React.FC = () => {
  const { videoId } = useParams<{ videoId: string }>();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [newComment, setNewComment] = useState('');

  // Mock video data
  const currentVideo = {
    id: videoId || '1',
    title: 'Building a Modern Web App with React and TypeScript',
    channel: 'Tech Channel',
    subscribers: '2.1M',
    views: '125,847 views',
    timestamp: '2 days ago',
    likes: '4.2K',
    dislikes: '23',
    description: `In this comprehensive tutorial, we'll build a modern web application using React and TypeScript. We'll cover component architecture, state management, routing, and best practices for scalable applications.

🔗 Resources:
- GitHub Repository: https://github.com/example/react-typescript-app
- Documentation: https://reactjs.org/docs
- TypeScript Handbook: https://typescriptlang.org/docs

📋 Timestamps:
0:00 Introduction
2:30 Project Setup
5:15 Component Architecture
8:45 State Management
12:30 Routing Implementation
15:42 Conclusion

Don't forget to like and subscribe for more web development tutorials!`,
    channelAvatar: '🔧'
  };

  const comments = [
    {
      id: 1,
      author: 'John Developer',
      avatar: '👨‍💻',
      timestamp: '2 hours ago',
      content: 'Great tutorial! The TypeScript integration was explained really well.',
      likes: 15
    },
    {
      id: 2,
      author: 'Sarah Code',
      avatar: '👩‍💻',
      timestamp: '5 hours ago',
      content: 'This helped me understand React hooks better. Thanks for the clear explanations!',
      likes: 8
    },
    {
      id: 3,
      author: 'Mike Frontend',
      avatar: '🧑‍💻',
      timestamp: '1 day ago',
      content: 'Could you make a follow-up video about testing these components?',
      likes: 23
    }
  ];

  const recommendedVideos = [
    {
      id: '2',
      title: 'Advanced React Patterns and Best Practices',
      channel: 'Tech Channel',
      views: '89K views',
      timestamp: '1 week ago',
      duration: '18:32',
      thumbnail: 'https://via.placeholder.com/168x94/4f46e5/ffffff?text=Advanced+React',
      channelAvatar: '🔧'
    },
    {
      id: '3',
      title: 'TypeScript for Beginners - Complete Guide',
      channel: 'Code Academy',
      views: '234K views',
      timestamp: '3 days ago',
      duration: '25:17',
      thumbnail: 'https://via.placeholder.com/168x94/059669/ffffff?text=TypeScript+Guide',
      channelAvatar: '📚'
    },
    {
      id: '4',
      title: 'State Management with Redux Toolkit',
      channel: 'Tech Channel',
      views: '156K views',
      timestamp: '1 week ago',
      duration: '22:45',
      thumbnail: 'https://via.placeholder.com/168x94/dc2626/ffffff?text=Redux+Toolkit',
      channelAvatar: '🔧'
    }
  ];

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      // Add comment logic here
      setNewComment('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main content */}
      <div className="lg:col-span-2 space-y-4">
        {/* Video Player */}
        <div className="bg-black rounded-lg overflow-hidden aspect-video">
          <div className="w-full h-full bg-gray-900 flex items-center justify-center text-white">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">▶</span>
              </div>
              <p className="text-lg">Video Player Placeholder</p>
              <p className="text-sm text-gray-300 mt-2">Click to play: {currentVideo.title}</p>
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="space-y-4">
          <h1 className="text-xl font-semibold text-gray-900">
            {currentVideo.title}
          </h1>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {currentVideo.views} • {currentVideo.timestamp}
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <HandThumbUpIcon className="w-5 h-5" />
                <span className="text-sm">{currentVideo.likes}</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <HandThumbDownIcon className="w-5 h-5" />
                <span className="text-sm">{currentVideo.dislikes}</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <ShareIcon className="w-5 h-5" />
                <span className="text-sm">Share</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <BookmarkIcon className="w-5 h-5" />
                <span className="text-sm">Save</span>
              </button>
              <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <EllipsisHorizontalIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Channel info */}
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                {currentVideo.channelAvatar}
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{currentVideo.channel}</h3>
                <p className="text-sm text-gray-600">{currentVideo.subscribers} subscribers</p>
              </div>
            </div>
            <button
              onClick={handleSubscribe}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-colors ${
                isSubscribed
                  ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  : 'bg-youtube-red text-white hover:bg-red-600'
              }`}
            >
              <BellIcon className="w-4 h-4" />
              <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
            </button>
          </div>

          {/* Description */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className={`text-sm text-gray-700 ${showFullDescription ? '' : 'line-clamp-3'}`}>
              {currentVideo.description.split('\n').map((line, index) => (
                <p key={index} className="mb-2 last:mb-0">{line}</p>
              ))}
            </div>
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-sm font-medium text-gray-900 mt-2 hover:text-blue-600 transition-colors"
            >
              {showFullDescription ? 'Show less' : 'Show more'}
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-medium text-gray-900">Comments</h3>
            <span className="text-sm text-gray-600">{comments.length}</span>
          </div>

          {/* Add comment */}
          <form onSubmit={handleCommentSubmit} className="space-y-3">
            <div className="flex space-x-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm">
                👤
              </div>
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 border-0 border-b border-gray-300 focus:border-blue-500 focus:ring-0 bg-transparent pb-2"
              />
            </div>
            {newComment && (
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setNewComment('')}
                  className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                >
                  Comment
                </button>
              </div>
            )}
          </form>

          {/* Comments list */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                  {comment.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm text-gray-900">{comment.author}</span>
                    <span className="text-xs text-gray-600">{comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <button className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors">
                      <HandThumbUpIcon className="w-4 h-4" />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 transition-colors">
                      <HandThumbDownIcon className="w-4 h-4" />
                    </button>
                    <button className="text-xs text-gray-600 hover:text-gray-800 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar - Recommended videos */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900">Up next</h3>
        {recommendedVideos.map((video) => (
          <div key={video.id} className="flex space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors">
            <div className="w-42 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                {video.title}
              </h4>
              <p className="text-xs text-gray-600">{video.channel}</p>
              <p className="text-xs text-gray-600">{video.views} • {video.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoPlayer;