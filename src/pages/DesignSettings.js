import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';

const themes = ['light', 'dark', 'modern', 'classic'];

const DesignSettings = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    theme: 'light',
    colors: { primary: '#6C63FF', secondary: '#00C2FF' },
    font: 'Inter',
    logoUrl: '',
    customImages: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const setField = (path, value) => {
    setForm(prev => {
      const next = { ...prev };
      if (path.startsWith('colors.')) {
        const key = path.split('.')[1];
        next.colors = { ...next.colors, [key]: value };
      } else {
        next[path] = value;
      }
      return next;
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const payload = {
        theme: form.theme,
        colors: form.colors,
        font: form.font,
        logoUrl: form.logoUrl,
        customImages: form.customImages
          ? form.customImages.split(',').map(s => s.trim()).filter(Boolean)
          : [],
      };
      await blogAPI.customizeBlog(Number(blogId), payload);
      setSuccess('Design saved');
      setTimeout(() => navigate(`/post/${blogId}`), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save design');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 640 }}>
      <div className="card card-soft p-4">
        <h1 className="h4 fw-bold mb-3">Design Settings</h1>

        {error && (
          <div className="alert alert-danger" role="alert">{error}</div>
        )}
        {success && (
          <div className="alert alert-success" role="alert">{success}</div>
        )}

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label">Theme</label>
            <select className="form-select" value={form.theme} onChange={(e) => setField('theme', e.target.value)}>
              {themes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="row g-2">
            <div className="col-sm-6">
              <label className="form-label">Primary Color</label>
              <input type="color" className="form-control form-control-color" value={form.colors.primary} onChange={(e) => setField('colors.primary', e.target.value)} />
            </div>
            <div className="col-sm-6">
              <label className="form-label">Secondary Color</label>
              <input type="color" className="form-control form-control-color" value={form.colors.secondary} onChange={(e) => setField('colors.secondary', e.target.value)} />
            </div>
          </div>

          <div className="mb-3 mt-2">
            <label className="form-label">Font</label>
            <input type="text" className="form-control" value={form.font} onChange={(e) => setField('font', e.target.value)} placeholder="Inter" />
          </div>

          <div className="mb-3">
            <label className="form-label">Logo URL</label>
            <input type="url" className="form-control" value={form.logoUrl} onChange={(e) => setField('logoUrl', e.target.value)} placeholder="https://example.com/logo.png" />
          </div>

          <div className="mb-3">
            <label className="form-label">Custom Images (comma-separated URLs)</label>
            <input type="text" className="form-control" value={form.customImages} onChange={(e) => setField('customImages', e.target.value)} placeholder="https://img1.png, https://img2.png" />
          </div>

          <button type="submit" className="btn btn-gradient w-100" disabled={saving}>
            {saving ? 'Saving...' : 'Save Design'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DesignSettings;


