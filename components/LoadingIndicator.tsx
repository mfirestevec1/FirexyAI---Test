
import React from 'react';

const LoadingIndicator: React.FC = () => (
  <div className="flex justify-start mb-4">
    <div className="bg-gray-700 text-gray-200 px-4 py-3 rounded-2xl rounded-bl-none shadow-md">
      <div className="flex items-center space-x-1">
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></span>
      </div>
    </div>
  </div>
);

export default LoadingIndicator;
