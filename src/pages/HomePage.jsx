import React from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import Hero from '../components/Home/Hero';
import Features from '../components/Home/Features';
import LatestPosts from '../components/Home/LatestPosts';

export default function HomePage({ posts, onNavigate, onSelectPost }) {
  return (
    <div className="min-h-screen from-purple-50 to-blue-50">
      <Header currentPage="home" onNavigate={onNavigate} />
      <Hero onNavigate={onNavigate} />
      <Features />
      <LatestPosts posts={posts} onNavigate={onNavigate} onSelectPost={onSelectPost} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}