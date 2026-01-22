import React from 'react';
import PostCard from '../Posts/PostCard';
import { ArrowRight } from 'lucide-react';

export default function LatestPosts({ posts, onNavigate, onSelectPost }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Latest Posts</h2>
          <p className="text-gray-600">Check out our most recent articles</p>
        </div>
        <button 
          onClick={() => onNavigate('posts')} 
          className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2"
        >
          View All <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {posts.slice(0, 3).map(post => (
          <PostCard 
            key={post.id} 
            post={post} 
            onClick={() => {
              onSelectPost(post);
              onNavigate('detail');
            }} 
          />
        ))}
      </div>
    </section>
  );
}