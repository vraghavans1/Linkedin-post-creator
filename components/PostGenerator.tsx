import React, { useState } from 'react';
import { generateLinkedInPost } from '../services/geminiService';
import { SparklesIcon } from './icons';

interface PostGeneratorProps {
  onPostScheduled: (postContent: string, sources?: { uri: string; title: string; }[]) => void;
}

const PostGenerator: React.FC<PostGeneratorProps> = ({ onPostScheduled }) => {
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [generatedSources, setGeneratedSources] = useState<{ uri: string; title: string; }[]>([]);
  const [currentTopic, setCurrentTopic] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (constraint?: { type: 'new' | 'same' }) => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    setGeneratedSources([]);

    try {
      const result = await generateLinkedInPost(constraint ? { ...constraint, topic: currentTopic } : undefined);
      setGeneratedContent(result.post);
      setGeneratedSources(result.sources);
      setCurrentTopic(result.topic);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSchedule = () => {
    if (generatedContent) {
      onPostScheduled(generatedContent, generatedSources);
      setGeneratedContent(null);
      setGeneratedSources([]);
      setCurrentTopic(null);
    }
  };
  
  const handleDiscard = () => {
    setGeneratedContent(null);
    setGeneratedSources([]);
    setCurrentTopic(null);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700 h-full flex flex-col">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 pb-4 border-b border-gray-700">
        Generate New Post
      </h2>
      
      {!generatedContent && !isLoading && (
        <div className="flex-grow flex flex-col items-center justify-center">
            <p className="text-gray-400 mb-4 text-center">Click the button to find the latest maritime insights and generate a post in your signature style.</p>
            <button
                onClick={() => handleGenerate()}
                disabled={isLoading}
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
            >
                <SparklesIcon className="h-6 w-6 mr-3" />
                {isLoading ? 'Generating...' : 'Generate Next Maritime Post'}
            </button>
        </div>
      )}

      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {isLoading && (
        <div className="text-center py-10 flex-grow flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto"></div>
            <p className="mt-4 text-gray-400">Searching for latest maritime data...</p>
            <p className="text-sm text-gray-500">This may take a moment.</p>
        </div>
      )}

      {generatedContent !== null && (
        <div className="mt-4 p-5 bg-gray-900/50 rounded-xl border border-gray-700 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold text-gray-200 mb-3">Generated Post Preview</h3>
          {currentTopic && <p className="text-sm text-blue-400 mb-3 -mt-2">Topic: <span className="font-semibold">{currentTopic}</span></p>}
          <textarea
            value={generatedContent}
            onChange={(e) => setGeneratedContent(e.target.value)}
            className="w-full flex-grow bg-gray-800/50 p-3 rounded-md text-gray-300 resize-none border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition min-h-[500px]"
            aria-label="Generated post content"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-4">
            <button
                onClick={() => handleGenerate({ type: 'new' })}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
            >
                Try Different Topic
            </button>
            <button
                onClick={() => handleGenerate({ type: 'same' })}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
            >
                Rewrite on Same Topic
            </button>
            <button
                onClick={handleSchedule}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors md:col-span-1"
            >
                Schedule Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostGenerator;