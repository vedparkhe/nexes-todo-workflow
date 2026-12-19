
import React, { useState } from 'react'
import './AuthPage.css'

type AuthMode = 'login' | 'register'

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')
  const [loading, setLoading] = useState(false)

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode)
    setMessage('')
    setPassword('')
    setConfirmPassword('')
  }

  const showFeedback = (
    text: string,
    type: 'success' | 'error'
  ) => {
    setMessage(text)
    setMessageType(type)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      showFeedback('Please fill in all required fields.', 'error')
      return
    }

    if (mode === 'register') {
      if (!name.trim()) {
        showFeedback('Please enter your full name.', 'error')
        return
      }

      if (password.length < 8) {
        showFeedback('Password must contain at least 8 characters.', 'error')
        return
      }

      if (password !== confirmPassword) {
        showFeedback('Passwords do not match.', 'error')
        return
      }
    }

    setLoading(true)

    // Frontend demo only.
    // Replace this section with your authentication API.

    await new Promise(resolve => setTimeout(resolve, 800))

    setLoading(false)

    if (mode === 'login') {
      showFeedback(
        'Demo login validated! Connect your authentication backend to continue.',
        'success'
      )
    } else {
      showFeedback(
        'Registration validated! Connect your authentication backend to create your account.',
        'success'
      )
    }
  }

  const handleForgotPassword = () => {
    if (!email.trim()) {
      showFeedback('Enter your email address first.', 'error')
      return
    }

    showFeedback(
      'Password reset is a demo feature. Connect your backend to enable it.',
      'success'
    )
  }

  return (
    <main className="athron-auth">

      {/* Background effects */}
      <div className="auth-background">
        <div className="auth-orb auth-orb-one" />
        <div className="auth-orb auth-orb-two" />
        <div className="auth-orb auth-orb-three" />
        <div className="auth-grid" />
      </div>

      {/* Main layout */}
      <div className="auth-layout">

        {/* Branding section */}
        <section className="auth-brand">

          <div className="brand-logo">
            <div className="brand-symbol">A</div>
            <span>ATHRON</span>
          </div>

          <div className="brand-content">
            <div className="brand-tag">
              <span className="status-dot" />
              INTELLIGENCE SYSTEM ONLINE
            </div>

            <h1>
              One Intelligence.
              <br />
              <span>Multiple Industries.</span>
            </h1>

            <p>
              Your productivity command center.
              Organize tasks, manage priorities and
              take control of your workflow with ATHRON.
            </p>

            <div className="brand-features">
              <div className="feature-item">
                <span className="feature-icon">✦</span>
                <div>
                  <strong>Smart Task Management</strong>
                  <small>Organize your workflow intelligently.</small>
                </div>
              </div>

              <div className="feature-item">
                <span className="feature-icon">◈</span>
                <div>
                  <strong>Advanced Productivity</strong>
                  <small>Focus on what matters most.</small>
                </div>
              </div>

              <div className="feature-item">
                <span className="feature-icon">⌘</span>
                <div>
                  <strong>Unified Workspace</strong>
                  <small>Everything in one command center.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="brand-footer">
            <span>ATHRON INTELLIGENCE SYSTEM</span>
            <span>VERSION 1.0</span>
          </div>
        </section>

        {/* Authentication card */}
        <section className="auth-card-wrapper">

          <div className="auth-card">

            <div className="auth-card-top">
              <div className="auth-mini-logo">A</div>

              <span className="secure-label">
                <span className="status-dot" />
                SECURE ACCESS
              </span>
            </div>

            {/* Heading */}
            <div className="auth-heading">
              <div className="auth-eyebrow">
                {mode === 'login' ? 'WELCOME BACK' : 'GET STARTED'}
              </div>

              <h2>
                {mode === 'login' ? (
                  <>Welcome <span>Back.</span></>
                ) : (
                  <>Create Your <span>Account.</span></>
                )}
              </h2>

              <p>
                {mode === 'login'
                  ? 'Sign in to access your productivity workspace.'
                  : 'Join ATHRON and build your productivity workspace.'}
              </p>
            </div>

            {/* Mode switch */}
            <div className="auth-tabs">
              <button
                type="button"
                className={mode === 'login' ? 'active' : ''}
                onClick={() => switchMode('login')}
              >
                Sign In
              </button>

              <button
                type="button"
                className={mode === 'register' ? 'active' : ''}
                onClick={() => switchMode('register')}
              >
                Create Account
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="auth-form">

              {mode === 'register' && (
                <div className="auth-field">
                  <label htmlFor="auth-name">FULL NAME</label>

                  <div className="auth-input-wrap">
                    <span className="input-icon">♙</span>

                    <input
                      id="auth-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">EMAIL ADDRESS</label>

                <div className="auth-input-wrap">
                  <span className="input-icon">✉</span>

                  <input
                    id="auth-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">PASSWORD</label>

                <div className="auth-input-wrap">
                  <span className="input-icon">♙</span>

                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete={
                      mode === 'login' ? 'current-password' : 'new-password'
                    }
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div className="auth-field">
                  <label htmlFor="auth-confirm">CONFIRM PASSWORD</label>

                  <div className="auth-input-wrap">
                    <span className="input-icon">♙</span>

                    <input
                      id="auth-confirm"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? 'HIDE' : 'SHOW'}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <div className="auth-options">
                  <label className="remember-option">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                  </label>

                  <button
                    type="button"
                    className="forgot-button"
                    onClick={handleForgotPassword}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {message && (
                <div
                  className={`auth-message ${messageType}`}
                  role="status"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                <span>
                  {loading
                    ? 'PLEASE WAIT...'
                    : mode === 'login'
                    ? 'SIGN IN TO ATHRON'
                    : 'CREATE YOUR ACCOUNT'}
                </span>

                <span className="submit-arrow">
                  {loading ? '◌' : '→'}
                </span>
              </button>

            </form>

            <div className="auth-divider">
              <span />
              <small>ATHRON WORKSPACE</small>
              <span />
            </div>

            <p className="auth-switch">
              {mode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() =>
                  switchMode(mode === 'login' ? 'register' : 'login')
                }
              >
                {mode === 'login' ? ' Create account' : ' Sign in'}
              </button>
            </p>

            <div className="auth-card-footer">
              <span>✦ POWERED BY ATHRON</span>
              <span>SECURE WORKSPACE</span>
            </div>

          </div>

        </section>
      </div>
    </main>
  )
}
