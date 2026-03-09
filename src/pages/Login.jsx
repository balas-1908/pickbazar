import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Demo credentials
  const VALID_EMAIL = "admin@gmail.com";
  const VALID_PASSWORD = "1234";
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
        setError("❌ Invalid email or password. Please try again.");
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    }, 1200);
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <Link to="/" className="login-logo">
            <span>🛒</span> PickBazar
          </Link>
          <h2>Your daily grocery partner</h2>
          <p>Fresh produce, great deals, delivered to your doorstep</p>
          <div className="login-features">
            <div className="feature-item">✅ Fresh & Organic Products</div>
            <div className="feature-item">🚀 Fast Delivery</div>
            <div className="feature-item">💰 Best Prices</div>
            <div className="feature-item">🔒 Secure Payments</div>
          </div>
        </div>
        <div className="login-banner-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=400&fit=crop"
            alt="Fresh groceries"
          />
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-tabs">
            <button
              className={`tab-btn ${isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>
            <button
              className={`tab-btn ${!isLogin ? "active" : ""}`}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          <h2 className="login-title">
            {isLogin ? "Welcome Back! 👋" : "Create Account 🎉"}
          </h2>
          <p className="login-subtitle">
            {isLogin
              ? "Sign in to your account to continue"
              : "Join us for great deals on fresh groceries"}
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                />
              </div>
            )}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {isLogin && (
              <div className="forgot-link">
                <a href="#">Forgot Password?</a>
              </div>
            )}
            {error && (
              <div style={{ color: "red", fontSize: "13px", background: "#fff0f0", padding: "10px 12px", borderRadius: "8px", border: "1px solid #ffcccc" }}>
                {error}
              </div>
            )}
            <button type="submit" className="login-submit-btn" disabled={loading}>
              {loading ? (
                <span className="spinner">⟳</span>
              ) : (
                isLogin ? "Sign In" : "Create Account"
              )}
            </button>
          </form>

          <div className="divider">
            <span>or continue with</span>
          </div>

          <div className="social-buttons">
            <button className="social-btn google">
              <span>G</span> Google
            </button>
            <button className="social-btn facebook">
              <span>f</span> Facebook
            </button>
          </div>

          <p className="switch-text">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="switch-btn">
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
