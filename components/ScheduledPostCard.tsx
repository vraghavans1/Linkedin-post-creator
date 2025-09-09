import React, { useState } from 'react';
import { ScheduledPost } from '../types';
import { CalendarIcon, TrashIcon, LinkIcon, ClipboardIcon } from './icons';

interface ScheduledPostCardProps {
  post: ScheduledPost;
  onDelete: (id: number) => void;
}

const ScheduledPostCard: React.FC<ScheduledPostCardProps> = ({ post, onDelete }) => {
  const [copied, setCopied] = useState(false);

  const formattedDate = post.date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(post.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };


  return (
    <div className="bg-gray-800/60 p-5 rounded-xl shadow-lg border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-3 text-blue-400">
          <CalendarIcon className="h-5 w-5" />
          <span className="font-semibold">{formattedDate}</span>
        </div>
        <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="text-gray-400 hover:text-green-400 transition-colors relative"
              aria-label="Copy post content"
            >
              <ClipboardIcon className="h-5 w-5" />
              {copied && <span className="absolute -top-7 -left-1/2 transform translate-x-1/4 bg-green-500 text-white text-xs px-2 py-1 rounded">Copied!</span>}
            </button>
            <button
              onClick={() => onDelete(post.id)}
              className="text-gray-500 hover:text-red-400 transition-colors"
              aria-label="Delete post"
            >
              <TrashIcon className="h-5 w-5" />
            </button>
        </div>
      </div>
      <p className="text-gray-300 mt-4 whitespace-pre-wrap">{post.content}</p>

      {post.sources && post.sources.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-700">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">Sources:</h4>
            <ul className="space-y-1">
                {post.sources.map(source => (
                    <li key={source.uri}>
                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center text-xs text-blue-400 hover:underline">
                            <LinkIcon className="h-3 w-3 mr-2 flex-shrink-0"/>
                            <span className="truncate">{source.title}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  );
};

export default ScheduledPostCard;
