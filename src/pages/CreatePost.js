import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreatePost = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    categories: '',
    tags: '',
    featuredImage: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.content.trim()) errors.content = 'Content is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const payload = {
        title: formData.title,
        content: formData.content,
        categories: formData.categories ? formData.categories.split(',').map(s => s.trim()).filter(Boolean) : [],
        tags: formData.tags ? formData.tags.split(',').map(s => s.trim()).filter(Boolean) : [],
        media: formData.featuredImage ? [formData.featuredImage] : [],
        createdBy: user?.userId || 1,
      };
      await blogAPI.createPost(payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <div className="card card-soft p-4">
        <div className="text-center mb-4">
          <h1 className="h4 fw-bold">Create New Post</h1>
          <p className="text-muted">Share your thoughts and ideas with the community</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Post Title</label>
            <input
              className={`form-control ${formErrors.title ? 'is-invalid' : ''}`}
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter a compelling title for your post..."
              required
            />
            {formErrors.title && <div className="invalid-feedback">{formErrors.title}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Categories (comma-separated)</label>
            <input
              className="form-control"
              name="categories"
              value={formData.categories}
              onChange={handleChange}
              placeholder="e.g. Database, NoSQL"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Tags (comma-separated)</label>
            <input
              className="form-control"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. MongoDB, Tutorial"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Featured Image URL (Optional)</label>
            <input
              className="form-control"
              name="featuredImage"
              value={formData.featuredImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Post Content</label>
            <textarea
              className={`form-control ${formErrors.content ? 'is-invalid' : ''}`}
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={12}
              placeholder="Write your post content here..."
              required
            />
            {formErrors.content && <div className="invalid-feedback">{formErrors.content}</div>}
          </div>

          <button type="submit" className="btn btn-gradient w-100" disabled={isSubmitting}>
            {isSubmitting ? 'Publishing...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
