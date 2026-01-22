import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import PostsPage from './pages/PostsPage';
import PostDetailPage from './pages/PostDetailPage';
import LoginPage from './pages/LoginPage';
import { fetchPosts, fetchCategories, login } from './services/api';

function App() {
  // Navigation state
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPost, setSelectedPost] = useState(null);
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Data state
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data on mount
  useEffect(() => {
    loadInitialData();
  }, []);

  // Load posts and categories
  const loadInitialData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [postsData, categoriesData] = await Promise.all([
        fetchPosts(),
        fetchCategories()
      ]);
      
      setPosts(postsData);
      setCategories(['All', ...categoriesData]);
    } catch (err) {
      setError('Ma\'lumotlarni yuklashda xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Reload posts
  const reloadPosts = async () => {
    setLoading(true);
    try {
      const data = await fetchPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError('Postlarni yuklashda xatolik yuz berdi');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get related posts
  const relatedPosts = selectedPost 
    ? posts.filter(p => 
        p.id !== selectedPost.id && 
        p.category === selectedPost.category
      ).slice(0, 2)
    : [];

  // Handle login
  const handleLogin = async () => {
    if (!email || !password) {
      alert('Iltimos, email va parolni kiriting');
      return;
    }

    setLoading(true);
    try {
      const response = await login(email, password);
      
      // Save token to localStorage
      if (response.token) {
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      
      alert('Login muvaffaqiyatli!');
      console.log('User logged in:', response);
      
      // Reset form and navigate
      setEmail('');
      setPassword('');
      setCurrentPage('home');
    } catch (err) {
      alert('Login xato! Email yoki parol noto\'g\'ri.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle navigation
  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Handle post selection
  const handleSelectPost = (post) => {
    setSelectedPost(post);
  };

  // Show loading screen on initial load
  if (loading && posts.length === 0) {
    return <Loading message="Ma'lumotlar yuklanmoqda..." />;
  }

  // Show error screen if initial load failed
  if (error && posts.length === 0) {
    return <ErrorMessage message={error} onRetry={loadInitialData} />;
  }

  // Render current page
  return (
    <div className="App">
      {currentPage === 'home' && (
        <HomePage 
          posts={posts} 
          onNavigate={handleNavigate} 
          onSelectPost={handleSelectPost} 
        />
      )}
      
      {currentPage === 'posts' && (
        <PostsPage 
          posts={filteredPosts}
          categories={categories}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          onCategoryChange={setSelectedCategory}
          onNavigate={handleNavigate}
          onSelectPost={handleSelectPost}
        />
      )}
      
      {currentPage === 'detail' && (
        <PostDetailPage 
          post={selectedPost}
          relatedPosts={relatedPosts}
          onNavigate={handleNavigate}
          onSelectPost={handleSelectPost}
        />
      )}
      
      {currentPage === 'login' && (
        <LoginPage 
          email={email}
          password={password}
          onEmailChange={(e) => setEmail(e.target.value)}
          onPasswordChange={(e) => setPassword(e.target.value)}
          onLogin={handleLogin}
          onBack={() => handleNavigate('home')}
          loading={loading}
        />
      )}
    </div>
  );
}

export default App;