import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AUTH_URL = import.meta.env.VITE_AUTH_URL

const RegisterPage = () => {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Only a convenience check. The server never sees the confirm field.
    if (password !== confirm) {
      setError('The two passwords do not match')
      return
    }

    setIsBusy(true)
    try {
      const res = await fetch(`${AUTH_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Registration failed')
        return
      }
      navigate('/login', { state: { registered: true } })
    } catch {
      setError(`Could not reach the login server. Is the auth server running on ${AUTH_URL}?`)
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 420 }}>
      <div className="card-body">
        <h2 className="card-title mb-3">Create an account</h2>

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
              minLength={3}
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
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="confirm" className="form-label">Confirm password</label>
            <input
              id="confirm"
              type="password"
              className="form-control"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={isBusy}>
            {isBusy ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-3 mb-0 small">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
