import { useState, useCallback } from 'react';
import { ScheduledPost } from '../types';

export const useScheduler = (initialPosts: ScheduledPost[] = []) => {
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(initialPosts);

  const addPost = useCallback((postContent: string, sources?: { uri: string; title: string; }[]) => {
    setScheduledPosts(prevPosts => {
      const sortedPosts = [...prevPosts].sort((a, b) => a.date.getTime() - b.date.getTime());
      
      let nextDate = new Date();
      if (sortedPosts.length > 0) {
        const lastPostDate = sortedPosts[sortedPosts.length - 1].date;
        nextDate = new Date(lastPostDate);
        nextDate.setDate(nextDate.getDate() + 3);
      } else {
        nextDate.setDate(nextDate.getDate() + 3);
      }
      // Set to a consistent time like 9 AM
      nextDate.setHours(9, 0, 0, 0);

      const newPost: ScheduledPost = {
        id: Date.now(),
        content: postContent,
        date: nextDate,
        sources: sources,
      };
      
      return [...sortedPosts, newPost];
    });
  }, []);

  const removePost = useCallback((postId: number) => {
    setScheduledPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  }, []);

  const sortedPosts = [...scheduledPosts].sort((a, b) => a.date.getTime() - b.date.getTime());

  return { scheduledPosts: sortedPosts, addPost, removePost };
};
