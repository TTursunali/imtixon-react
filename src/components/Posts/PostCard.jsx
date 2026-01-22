import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

export default function PostCard({ post, onClick }) {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer" 
      onClick={onClick}
    >
      <div className="h-48" style={{ background: post.image }}></div>
      <div className="p-6">
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {post.category}
        </span>
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
          <Calendar className="w-4 h-4" />
          <span>{post.date}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2">
          Read more <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}