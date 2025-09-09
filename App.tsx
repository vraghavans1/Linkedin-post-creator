import React from 'react';
import Header from './components/Header';
import PostGenerator from './components/PostGenerator';
import ScheduleView from './components/ScheduleView';
import { useScheduler } from './hooks/useScheduler';

const App: React.FC = () => {
  const { scheduledPosts, addPost, removePost } = useScheduler();

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:items-start">
          <div className="lg:col-span-1">
            <PostGenerator onPostScheduled={addPost} />
          </div>
          <div className="lg:col-span-1">
            <ScheduleView posts={scheduledPosts} onDeletePost={removePost} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;