import { useState } from 'react'
import { useMsal } from '@azure/msal-react'
import { loginRequest } from '../msalConfig'
import './Login.css'

export default function Login({ onLogin }) {
  const { instance } = useMsal()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [buyLoading, setBuyLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (username === 'paul' && password === 'jim') {
      onLogin()
    } else {
      setError('Invalid username or password.')
    }
  }

  function handleMicrosoftLogin() {
    instance.loginPopup(loginRequest).catch(() => {
      setError('Microsoft sign-in was cancelled or failed.')
    })
  }

  async function handleBuyAccess() {
    setBuyLoading(true)
    setError('')
    try {
      const res = await fetch('/api/create-payment-link', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || 'Could not create payment link.')
      }
    } catch {
      setError('Payment service unavailable. Try again later.')
    } finally {
      setBuyLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Megan Thee Stallion</h1>
        <p className="login-subtitle">Members only. Sign in to continue.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError('') }}
            autoComplete="username"
            autoFocus
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError('') }}
            autoComplete="current-password"
          />
          {error && <p className="login-error">{error}</p>}
          <button type="submit">Sign In</button>
        </form>

        <div className="login-divider"><span>or</span></div>

        <button className="microsoft-btn" onClick={handleMicrosoftLogin} type="button">
          <MicrosoftLogo />
          Sign in with Microsoft
        </button>

        <div className="login-divider"><span>or</span></div>

        <button
          className="buy-btn"
          onClick={handleBuyAccess}
          type="button"
          disabled={buyLoading}
        >
          {buyLoading ? 'Redirecting…' : '💳 Buy Access'}
        </button>
      </div>
    </div>
  )
}

function MicrosoftLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  )
}
