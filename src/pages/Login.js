// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../utils/api";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, message } = res.data;

      // Save JWT token
      localStorage.setItem("token", token);

      // Show success message
      setError("");
      
      // Redirect to admin page
      navigate("/admin");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-branding">
          <div className="login-brand-content">
            <div className="login-brand-logo">
              <span className="login-logo-icon">🍽️</span>
            </div>
            <h1 className="login-brand-name">MessMate</h1>
            <p className="login-brand-tagline">Your personal dining companion for delicious meals and hassle-free ordering</p>
            <div className="login-brand-features">
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>Easy meal ordering</span>
              </div>
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>Track your orders</span>
              </div>
              <div className="login-feature-item">
                <span className="login-feature-icon">✓</span>
                <span>Special offers & discounts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-section">
          <div className="login-card">
            <div className="login-header">
              <h2 className="login-title">Welcome Back!</h2>
              <p className="login-subtitle">Sign in to access your admin dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {error && (
                <div className="login-error-message">
                  <span className="login-error-icon">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="login-form-group">
                <label htmlFor="email" className="login-form-label">
                  Email Address
                </label>
                <div className="login-input-container">
                  <span className="login-input-icon">📧</span>
                  <input
                    type="email"
                    id="email"
                    className="login-form-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="login-form-group">
                <label htmlFor="password" className="login-form-label">
                  Password
                </label>
                <div className="login-input-container">
                  <span className="login-input-icon">🔒</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className="login-form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={togglePasswordVisibility}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>

              <div className="login-form-options">
                <label className="login-checkbox-container">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="login-forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <button 
                type="submit" 
                className={`login-btn ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="login-spinner"></span>
                    Signing In...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">🚀</span>
                    Sign In
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="login-security-notice">
        <div className="login-notice-content">
          <span className="login-security-icon">🔐</span>
          <span>Your login is secured with industry-standard encryption</span>
        </div>
      </div>
    </div>
  );
}

export default Login;