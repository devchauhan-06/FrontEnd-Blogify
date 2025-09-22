import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { blogAPI } from '../services/api';

const ManageCategories = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [newTag, setNewTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => { loadCategoriesAndTags(); }, []);

  const loadCategoriesAndTags = async () => {
    try {
      const [categoriesResponse, tagsResponse] = await Promise.all([
        blogAPI.getAllCategories(),
        blogAPI.getAllTags(),
      ]);
      setCategories(categoriesResponse.data["categories:"] || []);
      setTags(tagsResponse.data["tags:"] || []);
    } catch (err) {
      setError('Failed to load categories and tags');
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategory.trim()) { setError('Category name is required'); return; }
    setLoading(true); setError(null);
    try {
      await blogAPI.createCategory(newCategory.trim());
      setSuccess('Category created successfully!');
      setNewCategory('');
      loadCategoriesAndTags();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create category');
    } finally { setLoading(false); }
  };

  const handleCreateTag = async () => {
    if (!newTag.trim()) { setError('Tag name is required'); return; }
    setLoading(true); setError(null);
    try {
      await blogAPI.createTag(newTag.trim());
      setSuccess('Tag created successfully!');
      setNewTag('');
      loadCategoriesAndTags();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create tag');
    } finally { setLoading(false); }
  };

  const handleDeleteCategory = async (categoryName) => {
    if (window.confirm(`Are you sure you want to delete the category "${categoryName}"?`)) {
      setSuccess('Category deletion feature coming soon!');
    }
  };

  const handleDeleteTag = async (tagName) => {
    if (window.confirm(`Are you sure you want to delete the tag "${tagName}"?`)) {
      setSuccess('Tag deletion feature coming soon!');
    }
  };

  return (
    <div className="container py-4">
      <h1 className="h4 fw-bold mb-3">Manage Categories & Tags</h1>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card card-soft p-3 h-100">
            <div className="d-flex align-items-center mb-3">
              <span className="me-2">📂</span>
              <h2 className="h5 m-0">Categories</h2>
            </div>
            <div className="d-flex gap-2 mb-3">
              <input className="form-control" placeholder="New Category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleCreateCategory()} />
              <button className="btn btn-gradient" onClick={handleCreateCategory} disabled={loading || !newCategory.trim()}>Add</button>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {categories.map((c, idx) => (
                <div key={idx} className="badge bg-primary-subtle border text-dark p-2 d-flex align-items-center">
                  <span className="me-2">{c}</span>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteCategory(c)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card card-soft p-3 h-100">
            <div className="d-flex align-items-center mb-3">
              <span className="me-2">🏷️</span>
              <h2 className="h5 m-0">Tags</h2>
            </div>
            <div className="d-flex gap-2 mb-3">
              <input className="form-control" placeholder="New Tag" value={newTag} onChange={(e) => setNewTag(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleCreateTag()} />
              <button className="btn btn-gradient" onClick={handleCreateTag} disabled={loading || !newTag.trim()}>Add</button>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {tags.map((t, idx) => (
                <div key={idx} className="badge bg-light border text-dark p-2 d-flex align-items-center">
                  <span className="me-2">{t}</span>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteTag(t)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;

