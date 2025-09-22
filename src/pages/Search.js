import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { blogAPI } from '../services/api';

const Search = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [searchType, setSearchType] = useState('category');
  const [searchValue, setSearchValue] = useState('');
  const [sortBy, setSortBy] = useState('');
  
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableTags, setAvailableTags] = useState([]);

  useEffect(() => {
    loadCategoriesAndTags();
    const type = searchParams.get('type') || 'category';
    const value = searchParams.get('value') || '';
    const sort = searchParams.get('sort') || '';
    setSearchType(type);
    setSearchValue(value);
    setSortBy(sort);
    if (value) performSearch(type, value, sort);
  }, [searchParams]);

  const loadCategoriesAndTags = async () => {
    try {
      const [categoriesResponse, tagsResponse] = await Promise.all([
        blogAPI.getAllCategories(),
        blogAPI.getAllTags(),
      ]);
      setAvailableCategories(categoriesResponse.data["categories:"] || []);
      setAvailableTags(tagsResponse.data["tags:"] || []);
    } catch (err) {
      console.error('Error loading categories and tags:', err);
    }
  };

  const performSearch = async (type, value, sort) => {
    if (!value.trim()) { setSearchResults([]); return; }
    setLoading(true); setError(null);
    try {
      const response = await blogAPI.searchPosts(type, value, sort);
      setSearchResults(response.data.searchedPost || []);
      const params = new URLSearchParams();
      params.set('type', type);
      params.set('value', value);
      if (sort) params.set('sort', sort);
      setSearchParams(params);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => { e.preventDefault(); performSearch(searchType, searchValue, sortBy); };

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="container py-4">
      <h1 className="h4 fw-bold mb-3">Search Blog Posts</h1>

      <div className="card card-soft p-3 mb-4">
        <form onSubmit={handleSearch}>
          <div className="row g-2 align-items-center">
            <div className="col-md-3">
              <label className="form-label">Search Type</label>
              <select className="form-select" value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                <option value="category">Category</option>
                <option value="tags">Tags</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">{`Search by ${searchType}`}</label>
              <div className="input-group">
                <span className="input-group-text">🔎</span>
                <input className="form-control" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder={`Enter ${searchType} name...`} />
              </div>
            </div>
            <div className="col-md-3">
              <label className="form-label">Sort By</label>
              <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="">No sorting</option>
                <option value="date">Date (Newest First)</option>
                <option value="popularity">Popularity</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-gradient w-100" disabled={loading}>Search</button>
            </div>
          </div>
        </form>
      </div>

      {error && <div className="alert alert-danger mb-3">{error}</div>}

      {loading ? (
        <div className="d-flex justify-content-center py-4">
          <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
        </div>
      ) : searchResults.length > 0 ? (
        <>
          <p className="text-muted">Search Results ({searchResults.length} posts found)</p>
          <div className="row g-3">
            {searchResults.map((post) => (
              <div className="col-lg-4 col-md-6" key={post.blogId}>
                <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => navigate(`/post/${post.blogId}`)}>
                  {post.media && post.media.length > 0 && (
                    <img src={post.media[0]} alt={post.title} className="card-img-top" style={{ height: 200, objectFit: 'cover' }} />
                  )}
                  <div className="card-body">
                    <h6 className="card-title text-truncate">{post.title}</h6>
                    <p className="card-text" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {post.content}
                    </p>
                    {post.categories?.length > 0 && (
                      <div className="mb-2 d-flex flex-wrap gap-1">
                        {post.categories.slice(0, 2).map((c, idx) => (
                          <span key={idx} className="badge text-bg-primary">{c}</span>
                        ))}
                      </div>
                    )}
                    {post.tags?.length > 0 && (
                      <div className="mb-2 d-flex flex-wrap gap-1">
                        {post.tags.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="badge text-bg-light border">{t}</span>
                        ))}
                      </div>
                    )}
                    <small className="text-muted">{formatDate(post.createdAt)}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : searchValue ? (
        <div className="alert alert-info">No posts found for "{searchValue}" in {searchType}.</div>
      ) : (
        <div className="alert alert-info">Enter a search term to find blog posts.</div>
      )}
    </div>
  );
};

export default Search;

