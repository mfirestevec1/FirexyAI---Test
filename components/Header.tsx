import React from 'react';

const GeminiIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4285F4', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#9B72CB', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#F4B400', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#DB4437', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path d="M6 12.5C6 11.6716 6.67157 11 7.5 11H12V16C12 19.3137 9.31371 22 6 22V12.5Z" fill="url(#grad1)"/>
    <path d="M15 6.5C15 7.32843 15.6716 8 16.5 8H21L21 16C21 12.6863 18.3137 10 15 10V6.5Z" fill="url(#grad2)"/>
    <path d="M12 21.5C12 20.6716 12.6716 20 13.5 20H24.5C25.3284 20 26 20.6716 26 21.5V25C26 25.5523 25.5523 26 25 26H13C12.4477 26 12 25.5523 12 25V21.5Z" fill="#4285F4"/>
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-gray-100/80 backdrop-blur-sm border-b border-gray-200 p-4 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex items-center space-x-3">
        <GeminiIcon />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          FirexyAI <span className="text-indigo-600">o1 mini</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;