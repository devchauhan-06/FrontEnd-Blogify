import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { blogAPI } from '../services/api';

const CreateBlog = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    categories: '',
    tags: '',
    media: '',
    scheduledFor: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);

  const validateForm = () => {
    if (!formData.title.trim()) { setError('Title is required'); return false; }
    if (!formData.content.trim()) { setError('Content is required'); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true); setError(null); setSuccess(null);
    try {
      const postData = {
        title: formData.title,
        content: formData.content,
        categories: formData.categories ? formData.categories.split(',').map(s => s.trim()).filter(Boolean) : [],
        tags: formData.tags ? formData.tags.split(',').map(s => s.trim()).filter(Boolean) : [],
        createdBy: user.userId,
        media: formData.media ? formData.media.split(',').map(s => s.trim()).filter(Boolean) : [],
        upVotes: 0,
        downVotes: 0,
        viewCount: 0,
        scheduledFor: formData.scheduledFor || null,
        designSettings: {
          theme: 'light',
          colors: { primary: '#000000', secondary: '#ffffff' },
          font: 'Arial',
          logoUrl: '',
          customImages: []
        }
      };
      await blogAPI.createPost(postData);
      setSuccess('Blog post created successfully!');
      setTimeout(() => navigate('/home'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create blog post');
    } finally { setLoading(false); }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 900 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 fw-bold m-0">Create New Blog Post</h1>
        <button className="btn btn-outline-primary" onClick={() => setPreviewMode(!previewMode)}>
              {previewMode ? 'Edit' : 'Preview'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

        {previewMode ? (
        <div className="card card-soft">
          <div className="card-body">
            <h2 className="h4">{formData.title || 'Untitled'}</h2>
            <p style={{ whiteSpace: 'pre-wrap' }}>{formData.content || 'No content yet...'}</p>
            {formData.categories && (
              <div className="mt-2">
                <div className="text-muted small mb-1">Categories:</div>
                <div className="d-flex flex-wrap gap-1">
                  {formData.categories.split(',').map((c, i) => c.trim() && <span key={i} className="badge text-bg-primary">{c.trim()}</span>)}
                </div>
              </div>
            )}
            {formData.tags && (
              <div className="mt-2">
                <div className="text-muted small mb-1">Tags:</div>
                <div className="d-flex flex-wrap gap-1">
                  {formData.tags.split(',').map((t, i) => t.trim() && <span key={i} className="badge text-bg-light border">{t.trim()}</span>)}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="card card-soft p-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input className="form-control" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required placeholder="Enter your blog post title..." />
            </div>
            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea className="form-control" rows={12} value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required placeholder="Write your blog post content here..." />
            </div>
            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label">Categories (comma-separated)</label>
                <input className="form-control" value={formData.categories} onChange={(e) => setFormData({ ...formData, categories: e.target.value })} placeholder="Select categories..." />
              </div>
              <div className="col-md-6">
                <label className="form-label">Tags (comma-separated)</label>
                <input className="form-control" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} placeholder="Add tags..." />
              </div>
            </div>
            <div className="row g-2 mt-1">
              <div className="col-md-6">
                <label className="form-label">Schedule for (Optional)</label>
                <input type="datetime-local" className="form-control" value={formData.scheduledFor} onChange={(e) => setFormData({ ...formData, scheduledFor: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Media URLs (comma-separated)</label>
                <input className="form-control" value={formData.media} onChange={(e) => setFormData({ ...formData, media: e.target.value })} placeholder="https://img1.jpg, https://img2.png" />
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button type="button" className="btn btn-outline-secondary" disabled={loading} onClick={handleSubmit}>Save Draft</button>
              <button type="submit" className="btn btn-gradient" disabled={loading}>{loading ? 'Publishing...' : 'Publish'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CreateBlog;

