import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const isOwnProfile = currentUser && String(userId) === String(currentUser.userId);

  return (
    <div className="container py-4">
      <div className="card card-soft p-4 mb-4">
        <div className="d-flex align-items-center mb-3">
          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-4" style={{ width: 120, height: 120, fontSize: 48 }}>
            {(currentUser?.userName || 'U').substring(0, 1).toUpperCase()}
          </div>
          <div className="flex-grow-1">
            <h1 className="h3 fw-bold mb-1">{isOwnProfile ? currentUser?.userName : `User #${userId}`}</h1>
            <div className="text-muted">@{isOwnProfile ? (currentUser?.userName || 'user') : `user_${userId}`}</div>
          </div>
          {isOwnProfile && (
            <button className="btn btn-outline-primary">Edit Profile</button>
          )}
        </div>

        <div className="row g-3">
          <div className="col-sm-4">
            <div className="card h-100">
              <div className="card-body">
                <div className="text-muted small mb-1">Blogs Created</div>
                <div className="h4 m-0">—</div>
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="card h-100">
              <div className="card-body">
                <div className="text-muted small mb-1">Upvotes</div>
                <div className="h4 m-0">—</div>
              </div>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="card h-100">
              <div className="card-body">
                <div className="text-muted small mb-1">Followers</div>
                <div className="h4 m-0">—</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
