const API_URL = 'http://localhost:5175';

// GET so'rovi
export const fetchPosts = async () => {
  try {
    const response = await fetch(`${API_URL}/posts`);
    if (!response.ok) throw new Error('Failed to fetch posts');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};

// Bitta postni olish
export const fetchPostById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/posts/${id}`);
    if (!response.ok) throw new Error('Failed to fetch post');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
};

// Kategoriyalar bo'yicha filtrlash
export const fetchPostsByCategory = async (category) => {
  try {
    const url = category === 'All' 
      ? `${API_URL}/posts` 
      : `${API_URL}/posts?category=${category}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch posts by category');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching posts by category:', error);
    throw error;
  }
};

// Qidiruv
export const searchPosts = async (query) => {
  try {
    const response = await fetch(`${API_URL}/posts/search?q=${query}`);
    if (!response.ok) throw new Error('Failed to search posts');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching posts:', error);
    throw error;
  }
};

// Login
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Login failed');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

// Kategoriyalarni olish
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return ['Technology', 'Productivity', 'Design'];
  }
};

// Post yaratish (agar kerak bo'lsa)
export const createPost = async (postData, token) => {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(postData),
    });
    if (!response.ok) throw new Error('Failed to create post');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
};