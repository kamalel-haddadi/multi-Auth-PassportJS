import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { authAPI } from '../services/api'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setError(null)
      const response = await authAPI.getProfile()
      setProfileData(response.user)
    } catch (error) {
      console.error('Failed to fetch profile:', error)
      setError('Failed to load profile data')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await logout()
  }

  const getAuthMethod = () => {
    if (!profileData) return 'Unknown'
    
    if (profileData.googleId) return 'Google'
    if (profileData.githubId) return 'GitHub'
    return 'Email/Password'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchProfile} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <button onClick={handleLogout} className="logout-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16,17 21,12 16,7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          {/* Welcome Card */}
          <div className="dashboard-card welcome-card">
            <div className="card-header">
              <h2>Welcome back!</h2>
            </div>
            <div className="card-content">
              <div className="user-info">
                {profileData?.thumbnail && (
                  <img 
                    src={profileData.thumbnail} 
                    alt="Profile" 
                    className="profile-avatar"
                  />
                )}
                <div className="user-details">
                  <h3>{profileData?.username || 'User'}</h3>
                  <p className="user-email">{profileData?.email || user?.email}</p>
                  <span className="auth-badge">
                    {getAuthMethod()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Information */}
          <div className="dashboard-card profile-card">
            <div className="card-header">
              <h2>Profile Information</h2>
            </div>
            <div className="card-content">
              <div className="info-grid">
                <div className="info-item">
                  <label>Email</label>
                  <span>{profileData?.email || user?.email || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <label>Username</label>
                  <span>{profileData?.username || user?.username || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <label>User ID</label>
                  <span className="user-id">{profileData?.id || user?.id || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <label>Authentication Method</label>
                  <span>{getAuthMethod()}</span>
                </div>
                {profileData?.googleId && (
                  <div className="info-item">
                    <label>Google ID</label>
                    <span className="auth-id">{profileData.googleId}</span>
                  </div>
                )}
                {profileData?.githubId && (
                  <div className="info-item">
                    <label>GitHub ID</label>
                    <span className="auth-id">{profileData.githubId}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Account Status */}
          <div className="dashboard-card status-card">
            <div className="card-header">
              <h2>Account Status</h2>
            </div>
            <div className="card-content">
              <div className="status-grid">
                <div className="status-item">
                  <div className="status-indicator active"></div>
                  <div className="status-info">
                    <h4>Account Active</h4>
                    <p>Your account is in good standing</p>
                  </div>
                </div>
                <div className="status-item">
                  <div className="status-indicator verified"></div>
                  <div className="status-info">
                    <h4>Email Verified</h4>
                    <p>Your email address is confirmed</p>
                  </div>
                </div>
                {(profileData?.googleId || profileData?.githubId) && (
                  <div className="status-item">
                    <div className="status-indicator oauth"></div>
                    <div className="status-info">
                      <h4>OAuth Connected</h4>
                      <p>Connected to {getAuthMethod()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card actions-card">
            <div className="card-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="card-content">
              <div className="actions-grid">
                <button className="action-button" onClick={fetchProfile}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23,4 23,10 17,10"/>
                    <polyline points="1,20 1,14 7,14"/>
                    <path d="M20.49,9A9,9,0,0,0,5.64,5.64L1,10m22,4L18.36,18.36A9,9,0,0,1,3.51,15"/>
                  </svg>
                  Refresh Data
                </button>
                <button className="action-button secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20,6L9,17L4,12"/>
                  </svg>
                  View Activity
                </button>
                <button className="action-button secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4,15a1.65,1.65,0,0,0,.33,1.82L21.9,19a2,2,0,0,1,0,2.83,2,2,0,0,1-2.83,0L17,19.65a1.65,1.65,0,0,0-1.82-.33,1.65,1.65,0,0,0-1,.33L12,21.9a2,2,0,0,1-2.83,0,2,2,0,0,1,0-2.83L11.35,17a1.65,1.65,0,0,0,.33-1.82,1.65,1.65,0,0,0-.33-1L9.17,12,11.35,9.83a1.65,1.65,0,0,0,.33-1.82,1.65,1.65,0,0,0-.33-1L9.17,5a2,2,0,0,1,0-2.83,2,2,0,0,1,2.83,0L14.18,4.35a1.65,1.65,0,0,0,1.82.33,1.65,1.65,0,0,0,1-.33L19,2.1a2,2,0,0,1,2.83,0,2,2,0,0,1,0,2.83L19.65,7a1.65,1.65,0,0,0-.33,1.82,1.65,1.65,0,0,0,.33,1L21.9,12,19.65,14.18A1.65,1.65,0,0,0,19.4,15Z"/>
                  </svg>
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
