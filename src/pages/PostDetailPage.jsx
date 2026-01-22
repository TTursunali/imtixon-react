import React from 'react';
import { ArrowLeft, Calendar } from 'lucide-react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import PostCard from '../components/Posts/PostCard';

export default function PostDetailPage({ post, relatedPosts, onNavigate, onSelectPost }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="detail" onNavigate={onNavigate} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button 
          onClick={() => onNavigate('posts')} 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Posts</span>
        </button>

        <span className="inline-block bg-indigo-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
          {post.category}
        </span>

        <h1 className="text-5xl font-bold text-gray-900 mb-4">{post.title}</h1>
        
        <div className="flex items-center gap-4 text-gray-600 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              {post.author.charAt(0)}
            </div>
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{post.date}</span>
          </div>
        </div>

        <div className="h-96 rounded-2xl mb-8" style={{ background: post.image }}></div>

        <div className="prose prose-lg max-w-none">
          {post.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className={`mb-6 ${paragraph.trim().length < 50 ? 'text-2xl font-bold text-gray-900 mt-8' : 'text-gray-700 leading-relaxed'}`}>
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Posts</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map(relatedPost => (
              <PostCard 
                key={relatedPost.id} 
                post={relatedPost} 
                onClick={() => {
                  onSelectPost(relatedPost);
                  window.scrollTo(0, 0);
                }} 
              />
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}