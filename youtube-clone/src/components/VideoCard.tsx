import React from 'react';
import { useNavigate } from 'react-router-dom';

interface Video {
  id: string;
  title: string;
  channel: string;
  views: string;
  timestamp: string;
  duration: string;
  thumbnail: string;
  channelAvatar: string;
}

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const navigate = useNavigate();

  const handleVideoClick = () => {
    navigate(`/watch/${video.id}`);
  };

  const handleChannelClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/channel/${video.channel.toLowerCase().replace(' ', '-')}`);
  };

  return (
    <div 
      className="video-card cursor-pointer group"
      onClick={handleVideoClick}
    >
      {/* Thumbnail */}
      <div className="video-thumbnail">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-1 py-0.5 rounded">
          {video.duration}
        </div>
      </div>

      {/* Video info */}
      <div className="video-info">
        <div className="flex space-x-3">
          {/* Channel avatar */}
          <button
            onClick={handleChannelClick}
            className="flex-shrink-0 w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-sm hover:bg-gray-300 transition-colors"
          >
            {video.channelAvatar}
          </button>

          {/* Video details */}
          <div className="flex-1 min-w-0">
            <h3 className="video-title group-hover:text-blue-600 transition-colors">
              {video.title}
            </h3>
            <button
              onClick={handleChannelClick}
              className="video-meta hover:text-gray-900 transition-colors block"
            >
              {video.channel}
            </button>
            <div className="video-meta">
              {video.views} • {video.timestamp}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;