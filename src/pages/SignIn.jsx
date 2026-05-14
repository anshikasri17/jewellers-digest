// SignIn.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./signin.css";
import signinImage from "../assets/signin-image.jpg";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="signin-page">
      <div className="signin-container">

        {/* LEFT IMAGE */}
        <div className="signin-left">
          <img src={signinImage} alt="Jewellery Model" />

          <div className="image-overlay">
            <p>Your world of jewellery, curated to inspire.</p>

            <div className="gold-line">
              <span>◇</span>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="signin-right">

          <div className="signin-box">

            {/* BACK BUTTON */}
            <Link to="/" className="back-btn">
              ← Back
            </Link>

            {/* BRAND */}
            <h1 className="brand">
             JEWELLERS  DIGEST
            </h1>

            <div className="brand-divider">
              <span></span>
              <p>◇</p>
              <span></span>
            </div>

            <h2 className="welcome-title">
              Welcome 
            </h2>

            <p className="subtitle">
              Sign in to continue to your account
            </p>

            {/* EMAIL */}
            <div className="input-group">

              <label>Email address</label>

              <div className="input-wrapper">
                <span className="input-icon">✉</span>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            {/* PASSWORD */}
            <div className="input-group">

              <label>Password</label>

              <div className="input-wrapper">

                <span className="input-icon">🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>

              </div>

            </div>

            {/* OPTIONS */}
            <div className="options">

              <label className="checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <a href="/">Forgot password?</a>

            </div>

            {/* BUTTON */}
            <button className="signin-btn">
              SIGN IN
            </button>

            {/* OR */}
            <div className="or-divider">

              <span></span>

              <p>OR</p>

              <span></span>

            </div>

            {/* JOIN */}
            <button className="join-btn">
              JOIN THE CLUB
            </button>

            {/* SOCIAL */}
            <p className="continue">
              Or continue with
            </p>

            <div className="socials">

              <button className="social-btn">
                <span>G</span> Google
              </button>

              <button className="social-btn">
                <span>f</span> Facebook
              </button>

            </div>

            {/* TERMS */}
            <p className="terms">

              By signing in, you agree to our
              <a href="/"> Terms of Use </a>

              and

              <a href="/"> Privacy Policy</a>.

            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default SignIn;