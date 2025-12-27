import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import '../Pages.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [signedUpEmail, setSignedUpEmail] = useState('');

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

  const handleSocialSignup = async (provider) => {
    setIsLoading(true);
    try {
      if (supabase && supabase.auth && typeof supabase.auth.signInWithOAuth === 'function') {
        await supabase.auth.signInWithOAuth({ provider });
      } else {
        console.log('Social signup requested:', provider);
      }
    } catch (err) {
      console.error('Social signup error', err);
      setErrors({ general: 'Social signup failed' });
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter and one number';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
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
      // small delay for UX
      await new Promise((res) => setTimeout(res, 400));
      console.log('Signing up with:', formData);

      if (supabase && supabase.auth && typeof supabase.auth.signUp === 'function') {
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: { data: { name: formData.name } },
        });

        if (error) {
          console.error('Signup error:', error.message);
          setErrors({ general: error.message });
        } else {
          // If signup returned a session (email confirmation not required), navigate directly
          if (data?.session) {
            navigate('/todo');
          } else {
            // Otherwise instruct the user to confirm email and show a helpful panel
            setConfirmationSent(true);
            setSignedUpEmail(formData.email);
            setErrors({ general: 'Signup successful — please check your email to confirm your account before signing in.' });
          }
        }
      } else {
        // No supabase client available — mock success
        navigate('/todo');
      }
    } catch (err) {
      console.error(err);
      setErrors({ general: 'An unexpected error occurred' });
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

        <h1 className="auth-title">Create Your Account</h1>
        <p className="auth-subtitle">Start your productivity journey today</p>
        {errors.general && <div className="error-message general-error">{errors.general}</div>}

        {/* Social Signup Buttons */}
        <div className="social-login">
          <button 
            onClick={() => handleSocialSignup('google')}
            className="social-btn google-btn"
          >
            <span className="social-icon">🔍</span>
            Sign up with Google
          </button>
          <button 
            onClick={() => handleSocialSignup('github')}
            className="social-btn github-btn"
          >
            <span className="social-icon">💻</span>
            Sign up with GitHub
          </button>
        </div>

        {/* Divider */}
        <div className="divider">
          <span>or use email</span>
        </div>

        {/* Confirmation panel (shown when email confirmation is required) */}
        {confirmationSent && (
          <div className="confirmation-panel">
            <h3>✅ Check your email</h3>
            <p>We sent a confirmation link to <strong>{signedUpEmail}</strong>. Click the link in that email to confirm your account.</p>
            <p>If you don't see it, check your spam folder or configure SMTP in your Supabase project (Authentication → Settings → Email).</p>
            <div className="confirmation-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={async () => {
                  setIsLoading(true);
                  setErrors({});
                  try {
                    // Try signing in again in case the user has already confirmed
                    const { data, error } = await supabase.auth.signInWithPassword({
                      email: signedUpEmail,
                      password: formData.password,
                    });

                    if (error) {
                      setErrors({ general: 'Still not confirmed — please check your email and confirm before signing in.' });
                    } else if (data?.session) {
                      navigate('/todo');
                    } else {
                      setErrors({ general: 'Confirmation pending — check your email.' });
                    }
                  } catch (err) {
                    console.error('Confirmation sign-in attempt failed', err);
                    setErrors({ general: 'Could not sign in automatically. Please confirm your email and sign in.' });
                  } finally {
                    setIsLoading(false);
                  }
                }}
              >
                I confirmed — Sign me in
              </button>

              <button
                type="button"
                className="btn"
                onClick={() => {
                  // Provide instructions to create a confirmed user in the dashboard
                  setErrors({ general: 'If you cannot receive email, create or confirm a test user in Supabase Dashboard (Authentication → Users).' });
                }}
              >
                I can't receive email
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={async () => {
                  setIsLoading(true);
                  setErrors({});
                  try {
                    // Send a magic link which can act as a quick way to sign in/verify.
                    const { data, error } = await supabase.auth.signInWithOtp({ email: signedUpEmail });
                    if (error) {
                      console.error('Resend/magic link error:', error);
                      setErrors({ general: 'Could not send magic link — check SMTP settings in Supabase.' });
                    } else {
                      setErrors({ general: 'Magic link sent — check your email (also check spam).' });
                    }
                  } catch (err) {
                    console.error('Resend error:', err);
                    setErrors({ general: 'Could not send magic link. Check SMTP settings in Supabase.' });
                  } finally {
                    setIsLoading(false);
                  }
                }}
              >
                Resend confirmation / Send magic link
              </button>
            </div>
          </div>
        )}

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="John Doe"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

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
            <label htmlFor="password">Password *</label>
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
            <div className="password-hints">
              <p>Password must contain:</p>
              <ul>
                        <li className={formData.password.length >= 8 ? 'valid' : ''}>
                  {formData.password.length >= 8 ? '✓' : '○'} At least 8 characters
                </li>
                <li className={/(?=.*[A-Z])/.test(formData.password) ? 'valid' : ''}>
                  {/(?=.*[A-Z])/.test(formData.password) ? '✓' : '○'} One uppercase letter
                </li>
                <li className={/(?=.*\d)/.test(formData.password) ? 'valid' : ''}>
                  {/(?=.*\d)/.test(formData.password) ? '✓' : '○'} One number
                </li>
              </ul>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password *</label>
            <div className="password-input-group">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className={errors.agreeToTerms ? 'error' : ''}
              />
              <span>
                I agree to the{' '}
                <Link to="/terms" className="terms-link">
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link to="/privacy" className="terms-link">
                  Privacy Policy
                </Link>
                *
              </span>
            </label>
            {errors.agreeToTerms && <span className="error-message">{errors.agreeToTerms}</span>}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Creating Account...
              </>
            ) : 'Create Account'}
          </button>
        </form>

        {/* Helpful note about SMTP */}
        <div className="help-note">
          <p>
            If you don't get confirmation emails, make sure SMTP is configured in Supabase (Authentication → Settings → Email). For quick testing you can create a confirmed user in the Dashboard: <strong>Authentication → Users → New user</strong>.
          </p>
        </div>

        {/* Sign In Link */}
        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/signin" className="auth-link">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Benefits Section */}
        <div className="signup-benefits">
          <h3>✨ Benefits of joining TaskFlow:</h3>
          <ul>
            <li>✓ Unlimited personal tasks</li>
            <li>✓ Cross-device synchronization</li>
            <li>✓ Priority customer support</li>
            <li>✓ Export your data anytime</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
