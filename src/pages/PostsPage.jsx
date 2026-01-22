import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import SearchBar from '../components/Posts/SearchBar';
import CategoryFilter from '../components/Posts/CategoryFilter';
import PostCard from '../components/Posts/PostCard';

export default function PostsPage({ 
  posts, 
  categories, 
  searchQuery, 
  selectedCategory, 
  onSearchChange, 
  onCategoryChange, 
  onNavigate, 
  onSelectPost 
}) {
  return (
    <div className="min-h-screen  from-purple-50 to-blue-50">
      <Header currentPage="posts" onNavigate={onNavigate} />
      
      <section className=" from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Explore Our Posts</h1>
          <p className="text-xl mb-8">Discover amazing content from talented writers across various topics</p>
          <div className="max-w-2xl mx-auto">
            <SearchBar value={searchQuery} onChange={onSearchChange} />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryFilter 
          categories={categories} 
          selected={selectedCategory} 
          onSelect={onCategoryChange} 
        />
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map(post => (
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

      <Footer onNavigate={onNavigate} />
    </div>
  );
}