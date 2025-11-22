// lms-react-app/src/pages/LoginScreen.jsx

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginScreen = () => {
  // Local state for form inputs
  const [identifier, setIdentifier] = useState(''); // Can be username or email
  const [password, setPassword] = useState('');
  
  // Auth context for login logic and state
  const { login, isLoading, error, isAuthenticated } = useAuth();
  
  // Navigation hooks
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/'; // Redirect to home or path before login

  // --- Effect for Redirection after Login ---
  useEffect(() => {
    // If the user is already authenticated (e.g., loaded from localStorage) 
    // or just successfully logged in, redirect them.
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectPath]);


  // --- Form Submission Handler ---
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // Call the login function from AuthContext
      await login(identifier, password);
      // Redirection handled by useEffect
    } catch (err) {
      // Error handling is managed by AuthContext and displayed below
      console.error(err); 
    }
  };

  return (
    <div className="auth-container">
      
      {/* Auth Card Layout */}
      <div className="auth-card">
        <h2 className='auth-title'>Sign in to your LMS</h2>
        
        {/* Error Message Display */}
        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={submitHandler}>
        <div className="auth-form-group">
            {/* Identifier Input */}
            <div>
              <label htmlFor="identifier">Username or Email</label>
              <input
                id="identifier"
                name="identifier"
                type="text"
                required
                placeholder="Username or Email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>
            {/* Password Input */}
            <div>
              <label htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`auth-submit-btn ${isLoading ? 'disabled' : ''}`}
            >
              {isLoading ? (
                <svg className="auth-spinner" viewBox="0 0 24 24">
                  {/* Tailwind Spinner SVG */}
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Sign In'
              )}
            </button>
          </div>
        </form>

        {/* Link to Registration */}
        <div className="auth-link">
          Not a member?{' '}
          <Link to="/register" className="auth-link-text">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;