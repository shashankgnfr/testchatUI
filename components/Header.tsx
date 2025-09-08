import React from 'react';

interface HeaderProps {
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-900 bg-opacity-80 backdrop-blur-sm border-b border-gray-700 text-white sticky top-0 z-20">
      <div className="flex items-center space-x-2">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <h1 className="text-xl font-bold">shagunpaglu</h1>
      </div>
      <button
        onClick={onLogout}
        className="px-4 py-2 text-sm font-medium bg-gray-700 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-pink-500 transition-colors"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
