
import React from 'react';
import { LinkedInIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/10 backdrop-blur-lg shadow-md w-full sticky top-0 z-10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center space-x-3">
          <LinkedInIcon className="h-8 w-8 text-blue-500" />
          <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
            AI Post Scheduler
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
