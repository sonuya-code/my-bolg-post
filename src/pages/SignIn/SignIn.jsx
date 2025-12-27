import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Pages.css';
import { supabase } from '../../lib/supabase';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        console.error('Signin error:', error.message);
        // Provide a helpful hint if account needs confirmation
        if ((error.message || '').toLowerCase().includes('invalid login') || (error.message || '').toLowerCase().includes('credentials')) {
          setErrors((prev) => ({ ...prev, general: 'Invalid credentials — check your email and password. If you recently signed up, make sure you confirmed your email.' }));
        } else {
          setErrors((prev) => ({ ...prev, general: error.message }));
        }
      } else {
        // If session exists, navigate; otherwise require confirmation
        if (data?.session) {
          navigate('/todo');
        } else {
          setErrors((prev) => ({ ...prev, general: 'Sign-in requires email confirmation. Please check your email.' }));
        }
      }
    } catch (err) {
      console.error(err);
      setErrors((prev) => ({ ...prev, general: 'An unexpected error occurred' }));
    } finally {
      setIsLoading(false);
    }
  };


  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    try {
      if (supabase && supabase.auth && typeof supabase.auth.signInWithOAuth === 'function') {
        await supabase.auth.signInWithOAuth({ provider });
      } else {
        console.log('Social login requested:', provider);
      }
    } catch (err) {
      console.error('Social login error', err);
      setErrors({ general: 'Social login failed' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="logo-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 12H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 16H15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 9C9.55228 9 10 8.55228 10 8C10 7.44772 9.55228 7 9 7C8.44772 7 8 7.44772 8 8C8 8.55228 8.44772 9 9 9Z" fill="#4F46E5"/>
              <path d="M9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13Z" fill="#4F46E5"/>
              <path d="M9 17C9.55228 17 10 16.5523 10 16C10 15.4477 9.55228 15 9 15C8.44772 15 8 15.4477 8 16C8 16.5523 8.44772 17 9 17Z" fill="#4F46E5"/>
              <path d="M14 5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5H14Z" fill="#4F46E5"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-primary">Task</span>
            <span className="logo-secondary">Flow</span>
          </div>
        </div>

        <h1 className="auth-title">Sign In to Your Account</h1>
        <p className="auth-subtitle">Welcome back! Please enter your details.</p>
        {errors.general && <div className="error-message general-error">{errors.general}</div>}

        {/* Divider */}
        <div className="divider">
          <span>or continue with</span>
        </div>

        {/* Social Login Buttons */}
        <div className="social-login">
          <button 
            onClick={() => handleSocialLogin('google')}
            className="social-btn google-btn"
          >
            <span className="social-icon">🔍</span>
            Continue with Google
          </button>
          <button 
            onClick={() => handleSocialLogin('github')}
            className="social-btn github-btn"
          >
            <span className="social-icon">💻</span>
            Continue with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="divider">
          <span>or use email</span>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <div className="password-label">
              <label htmlFor="password">Password *</label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>
            <div className="password-input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>Remember me for 30 days</span>
            </label>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : 'Sign In'}
          </button>
        </form>

        {/* Magic link helper (quick sign-in by email link) */}
        <div className="magic-link-helper">
          <p className="small">Prefer a magic link instead of password?</p>
          <div className="magic-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={async () => {
                setIsLoading(true);
                setErrors({});
                try {
                  if (!formData.email) {
                    setErrors({ general: 'Enter your email first to receive a magic link.' });
                    return;
                  }
                  const { data, error } = await supabase.auth.signInWithOtp({ email: formData.email });
                  if (error) {
                    console.error('Magic link error:', error);
                    setErrors({ general: 'Could not send magic link. Check your email or SMTP settings in Supabase.' });
                  } else {
                    setErrors({ general: 'Magic link sent — check your email (also check spam).' });
                  }
                } catch (err) {
                  console.error('Magic link failed:', err);
                  setErrors({ general: 'Could not send magic link. Check SMTP settings in Supabase.' });
                } finally {
                  setIsLoading(false);
                }
              }}
              disabled={isLoading}
            >
              Send magic link
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/signup" className="auth-link">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;