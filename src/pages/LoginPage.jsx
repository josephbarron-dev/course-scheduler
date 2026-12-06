import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { saveToken } from '../utils/token'

const AUTH_URL = import.meta.env.VITE_AUTH_URL

const LoginPage = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Messages passed along by the Register page or by a page that found the token expired
  const justRegistered = location.state?.registered
  const sessionEnded = location.state?.expired

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsBusy(true)
    try {
      const res = await fetch(`${AUTH_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed')
        return
      }
      saveToken(data.accessToken)
      navigate('/')
    } catch {
      setError(`Could not reach the login server. Is the auth server running on ${AUTH_URL}?`)
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 420 }}>
      <div className="card-body">
        <h2 className="card-title mb-3">Log in</h2>

        {justRegistered && (
          <div className="alert alert-success">Account created. Log in below.</div>
        )}
        {sessionEnded && (
          <div className="alert alert-warning">Your session ended. Please log in again.</div>
        )}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="userName" className="form-label">Username</label>
            <input
              id="userName"
              className="form-control"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={isBusy}>
            {isBusy ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="mt-3 mb-0 small">
          No account yet? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
