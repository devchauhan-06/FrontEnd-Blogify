import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/helpers';

const PostDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const initial = location.state?.post;

  const [post, setPost] = useState(initial || null);
  const [loading, setLoading] = useState(!initial);
  const [error, setError] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const blogId = Number(slug);

  useEffect(() => { if (!initial) fetchById(blogId); }, [blogId]);

  const fetchById = async (id) => {
    try {
      setLoading(true); setError(null);
      const res = await blogAPI.searchPosts('category', '', 'date');
      const list = res.data.searchedPost || [];
      const found = list.find((b) => b.blogId === id);
      if (!found) throw new Error('Post not found');
      setPost(found);
    } catch (err) {
      setError('Post not found');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!post) return;
    if (window.confirm('Are you sure you want to delete this post?')) {
      try { await blogAPI.deletePost(post.blogId); navigate('/home'); } catch {}
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim() || !isAuthenticated || !post) return;
    try {
      await blogAPI.addComment(post.blogId, user.userId || 1, comment.trim());
      setComments((prev) => [...prev, { userId: user.userId || 1, content: comment.trim(), createdAt: new Date().toISOString() }]);
      setComment('');
    } catch {}
  };

  if (loading) {
    return (
      <div className="container py-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">{error || 'Post not found'}</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="card card-soft p-4">
        <div className="mb-4">
          <h1 className="h3 fw-bold mb-3">{post.title}</h1>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="d-flex align-items-center">
              <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2" style={{ width: 48, height: 48 }}>
                {(post.createdBy || 'U').toString().charAt(0)}
              </div>
              <div>
                <div className="fw-semibold">Author #{post.createdBy}</div>
                <small className="text-muted">{formatDate(post.createdAt)}</small>
              </div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => navigate(`/edit-post/${post.blogId}`, { state: { post } })}>Edit</button>
              <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => navigate(`/design/${post.blogId}`)}>Design</button>
              <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>Delete</button>
            </div>
          </div>

          <div className="mb-3">
            {(post.categories || []).map((c, i) => (
              <span key={`c-${i}`} className="badge text-bg-primary me-1 mb-1">{c}</span>
            ))}
            {(post.tags || []).map((t, i) => (
              <span key={`t-${i}`} className="badge text-bg-light border me-1 mb-1">{t}</span>
            ))}
          </div>

          {post.media && post.media.length > 0 && (
            <div className="mb-3">
              <img src={post.media[0]} alt={post.title} className="img-fluid rounded" style={{ height: 400, objectFit: 'cover', width: '100%' }} />
            </div>
          )}
        </div>

        <div className="mb-4">
          <div style={{ lineHeight: 1.8, fontSize: '1.1rem' }}>{post.content}</div>
        </div>

        <hr />

        <div>
          <h2 className="h5">Comments ({comments.length})</h2>
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="mb-3">
              <textarea className="form-control mb-2" rows={3} placeholder="Write a comment..." value={comment} onChange={(e) => setComment(e.target.value)} />
              <button type="submit" className="btn btn-gradient" disabled={!comment.trim()}>Post Comment</button>
            </form>
          ) : (
            <div className="mb-3 text-muted">
              Please <button className="btn btn-link p-0 align-baseline" onClick={() => navigate('/login')}>sign in</button> to leave a comment.
            </div>
          )}

          {comments.map((c, idx) => (
            <div key={idx} className="card mb-2">
              <div className="card-body">
                <div className="d-flex align-items-center mb-1">
                  <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center me-2" style={{ width: 32, height: 32 }}>U</div>
                  <div className="fw-semibold">User #{c.userId}</div>
                  <small className="text-muted ms-2">{formatDate(c.createdAt || new Date())}</small>
                </div>
                <div>{c.content}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
