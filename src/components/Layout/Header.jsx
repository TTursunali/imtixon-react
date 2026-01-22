import React from 'react';
import Logo from './Logo';

export default function Header({ currentPage, onNavigate }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Logo onClick={() => onNavigate('home')} />
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => onNavigate('home')} 
              className={`font-medium ${currentPage === 'home' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('posts')} 
              className={`font-medium ${currentPage === 'posts' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Posts
            </button>
            <button 
              onClick={() => onNavigate('login')} 
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Login
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}