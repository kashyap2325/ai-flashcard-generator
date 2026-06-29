import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getUserByEmail, loginUser } from '../utils/auth.js'

function Login() {
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const successMessage = location.state?.message || ''

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    const savedUser = getUserByEmail(email)

    if (!savedUser || savedUser.password !== password) {
      setError('Invalid email or password.')
      return
    }

    // Store a fake token and the logged-in user so protected routes can open.
    loginUser({
      name: savedUser.name,
      email: savedUser.email,
    })

    navigate('/dashboard')
  }

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <h1>Login</h1>
        <p className="muted-text">Use the account you registered in localStorage.</p>

        {successMessage ? <div className="alert alert--success">{successMessage}</div> : null}
        {error ? <div className="alert alert--error">{error}</div> : null}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="loginEmail">Email</label>
            <input
              id="loginEmail"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword">Password</label>
            <input
              id="loginPassword"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="primary-btn primary-btn--full">
            Login
          </button>

          <div className="auth-footer">
            <Link to="/forgot-password" className="text-link">
              Forgot password?
            </Link>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Login
