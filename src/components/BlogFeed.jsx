import React, { useState, useEffect } from 'react';
import Post from './Post';

const initialPosts = [
  { id: '1', title: 'Моя первая статья', content: 'Текст статьи...', authorId: 'user123', authorName: 'Иван' },
  { id: '2', title: 'Чужая публикация', content: 'Текст чужой статьи...', authorId: 'user999', authorName: 'Петр' },
];

const mockCurrentUser = { id: 'user123', name: 'Иван' };

const BlogFeed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const savedPosts = localStorage.getItem('posts');
    if (savedPosts) {
      try {
        setPosts(JSON.parse(savedPosts));
      } catch (e) {
        setPosts(initialPosts);
      }
    } else {
      localStorage.setItem('posts', JSON.stringify(initialPosts));
      setPosts(initialPosts);
    }
  }, []);

  const handleDeletePost = (postId) => {
    const updatedPosts = posts.filter(post => post.id !== postId);
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2>Лента блога</h2>
      <p>Вы вошли как: <strong>{mockCurrentUser.name}</strong></p>
      <hr />
      {posts.map(post => (
        <Post key={post.id} post={post} currentUser={mockCurrentUser} onDelete={handleDeletePost} />
      ))}
    </div>
  );
};

export default BlogFeed; 
