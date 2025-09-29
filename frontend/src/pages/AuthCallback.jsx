import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const AuthCallback = () => {
  const navigate = useNavigate()
  const { checkAuthStatus } = useAuth()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Check if authentication was successful by verifying cookies
        await checkAuthStatus()
        
        // Small delay to ensure state updates
        setTimeout(() => {
          navigate('/dashboard', { replace: true })
        }, 500)
      } catch (error) {
        console.error('OAuth callback error:', error)
        navigate('/login?error=oauth_failed', { replace: true })
      }
    }

    handleCallback()
  }, [navigate, checkAuthStatus])

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Completing Authentication</h1>
          <p>Please wait while we sign you in...</p>
        </div>
        
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Redirecting to dashboard...</p>
        </div>
      </div>
    </div>
  )
}

export default AuthCallback
