import React, { useEffect, useState } from 'react';

function Posts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://instagram-backend-iuaz.onrender.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  
return (
  <div className="posts-wrapper">
    {posts.map(post => (
      <div className="post-card" key={post.id}>
        <div className="post-header">
          <img className="profile-pic" src={post.user.profile_pic} alt="" />
          <b className="username">{post.user.username}</b>
        </div>

        <img className="post-image" src={post.image} alt="post" />

        <div className="post-actions">
          <i className="bi bi-heart"></i>
          <i className="bi bi-chat"></i>
          <i className="bi bi-send"></i>
        </div>

        <div className="likes"><b>{post.likes} Likes</b></div>
        <p className="caption">{post.user.username} {post.caption}</p>
      </div>
    ))}
  </div>
);
}

export default Posts;
