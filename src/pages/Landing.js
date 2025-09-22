import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated) navigate('/home', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleGetStarted = () => navigate('/register');
  const handleLogin = () => navigate('/login');

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} className="d-flex align-items-center py-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-6 text-white">
            <h1 className="display-5 fw-bold mb-3" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text', backgroundImage: 'linear-gradient(45deg, #fff 30%, #e3f2fd 90%)' }}>Blogify</h1>
            <h2 className="h4 fw-light mb-3" style={{ opacity: 0.9 }}>Share Your Stories with the World</h2>
            <p className="mb-4" style={{ opacity: 0.85, lineHeight: 1.8 }}>
              Create, publish, and discover amazing content. Blogify makes it easy to 
              express your thoughts and connect with readers who share your passions.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <button className="btn btn-light px-4 py-2 fw-bold" onClick={handleGetStarted}>Get Started</button>
              <button className="btn btn-outline-light px-4 py-2 fw-bold" onClick={handleLogin}>Sign In</button>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card shadow-lg" style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 16 }}>
              <div className="card-body p-4">
                <h3 className="h4 text-center fw-bold mb-4" style={{ color: '#333' }}>Why Choose Blogify?</h3>

                <div className="d-flex align-items-start mb-3">
                  <div className="me-3" style={{ color: '#667eea', fontSize: '1.5rem' }}>✍️</div>
                  <div>
                    <div className="fw-bold" style={{ color: '#333' }}>Easy Publishing</div>
                    <div className="text-muted small">Write and publish your content with our intuitive editor</div>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-3">
                  <div className="me-3" style={{ color: '#667eea', fontSize: '1.5rem' }}>👥</div>
                  <div>
                    <div className="fw-bold" style={{ color: '#333' }}>Connect & Engage</div>
                    <div className="text-muted small">Build a community around your content and ideas</div>
                  </div>
                </div>

                <div className="d-flex align-items-start">
                  <div className="me-3" style={{ color: '#667eea', fontSize: '1.5rem' }}>⚡</div>
                  <div>
                    <div className="fw-bold" style={{ color: '#333' }}>Fast & Reliable</div>
                    <div className="text-muted small">Lightning-fast performance with reliable hosting</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
