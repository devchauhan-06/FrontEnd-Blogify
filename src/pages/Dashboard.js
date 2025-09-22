import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lifetime, setLifetime] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.userId) fetchData(); else setLoading(false);
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true); setError(null);
      const [lt, mo] = await Promise.all([
        blogAPI.getLifetimeAnalytics(user.userId),
        blogAPI.getMonthlyAnalytics(user.userId),
      ]);
      setLifetime(lt.data);
      setMonthly(mo.data || []);
    } catch (err) {
      setError('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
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

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h4 fw-bold mb-1">Dashboard</h1>
          <div className="text-muted">Track your performance and manage your content</div>
        </div>
        <button className="btn btn-gradient" onClick={() => navigate('/create-blog')}>New Post</button>
      </div>

      {error && <div className="alert alert-danger mb-3">{error}</div>}

      {lifetime && (
        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-md-3">
            <div className="card h-100"><div className="card-body">
              <div className="text-muted small">Total Blogs</div>
              <div className="h4 m-0">{lifetime.blogs || 0}</div>
            </div></div>
          </div>
          <div className="col-sm-6 col-md-3">
            <div className="card h-100"><div className="card-body">
              <div className="text-muted small">Views</div>
              <div className="h4 m-0">{lifetime.viewCount || 0}</div>
            </div></div>
          </div>
          <div className="col-sm-6 col-md-3">
            <div className="card h-100"><div className="card-body">
              <div className="text-muted small">Upvotes</div>
              <div className="h4 m-0">{lifetime.upVotes || 0}</div>
            </div></div>
          </div>
          <div className="col-sm-6 col-md-3">
            <div className="card h-100"><div className="card-body">
              <div className="text-muted small">Comments</div>
              <div className="h4 m-0">{lifetime.commentCount || 0}</div>
            </div></div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <div className="d-flex align-items-center mb-2">
            <span className="me-2">📈</span>
            <h2 className="h6 m-0">Monthly Performance</h2>
          </div>
          {monthly.length === 0 ? (
            <div className="text-muted">No monthly data yet. Start publishing!</div>
          ) : (
            <div className="row g-3">
              {monthly.map((m, idx) => (
                <div className="col-sm-6 col-md-3" key={idx}>
                  <div className="card h-100 border-0 border-top border-3" style={{ borderTopColor: '#6C63FF' }}>
                    <div className="card-body">
                      <div className="text-muted small mb-1">{m._id?.month}/{m._id?.year}</div>
                      <div className="small">Blogs: {m.blogs}</div>
                      <div className="small">Views: {m.viewCount}</div>
                      <div className="small">Upvotes: {m.upVotes}</div>
                      <div className="small">Comments: {m.commentCount}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
