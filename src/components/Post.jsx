import React from 'react';

const Post = ({ post, currentUser, onDelete }) => {
  const isAuthor = currentUser && currentUser.id === post.authorId;

  const handleDeleteClick = () => {
    const isConfirmed = window.confirm('Вы уверены, что хотите удалить эту статью?');
    if (isConfirmed) {
      onDelete(post.id);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>Автор: {post.authorName}</small>
      <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
        <button onClick={() => alert('Редактировать')}>Редактировать</button>
        {isAuthor && (
          <button onClick={handleDeleteClick} style={{ backgroundColor: '#ff4d4f', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
            🗑️ Удалить
          </button>
        )}
      </div>
    </div>
  );
};

export default Post;
