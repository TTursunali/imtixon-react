import React from 'react';
import { Edit3 } from 'lucide-react';

export default function Logo({ onClick }) {
  return (
    <div 
      className="flex items-center gap-2 cursor-pointer" 
      onClick={onClick}
    >
      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
        <Edit3 className="w-5 h-5 text-white" />
      </div>
      <span className="text-xl font-bold text-gray-900">Blogify</span>
    </div>
  );
}