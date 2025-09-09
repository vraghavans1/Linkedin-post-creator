
import React from 'react';
import { ScheduledPost } from '../types';
import ScheduledPostCard from './ScheduledPostCard';
import { LinkedInIcon } from './icons';

interface ScheduleViewProps {
  posts: ScheduledPost[];
  onDeletePost: (id: number) => void;
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ posts, onDeletePost }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700 h-full">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 pb-4 border-b border-gray-700">
        Upcoming Posts
      </h2>
      {posts.length > 0 ? (
        <div className="space-y-5 overflow-y-auto max-h-[calc(100vh-200px)] pr-2">
          {posts.map(post => (
            <ScheduledPostCard key={post.id} post={post} onDelete={onDeletePost} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <LinkedInIcon className="h-16 w-16 text-gray-600 mx-auto" />
          <h3 className="mt-4 text-xl font-semibold text-gray-400">Your schedule is empty.</h3>
          <p className="mt-1 text-gray-500">Generate a post on the left to get started!</p>
        </div>
      )}
    </div>
  );
};

export default ScheduleView;
