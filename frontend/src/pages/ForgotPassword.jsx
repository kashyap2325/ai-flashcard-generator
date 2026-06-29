import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserByEmail, updatePasswordByEmail } from '../utils/auth.js'

function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!email.trim() || !newPassword || !confirmPassword) {
      setError('Please fill in all fields.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const user = getUserByEmail(email)

    if (!user) {
      setError('No account found for this email.')
      return
    }

    // This is a frontend-only reset flow, so we update the saved password in localStorage.
    const result = updatePasswordByEmail(email, newPassword)

    if (!result.ok) {
      setError(result.message)
      return
    }

    setMessage('Password updated. You can now log in with the new password.')
    setTimeout(() => navigate('/login', { state: { message: 'Password updated successfully. Please log in.' } }), 1200)
  }

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <h1>Forgot Password</h1>
        <p className="muted-text">
          Reset your password using the email stored in localStorage.
        </p>

        {error ? <div className="alert alert--error">{error}</div> : null}
        {message ? <div className="alert alert--success">{message}</div> : null}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="forgotEmail">Email</label>
            <input
              id="forgotEmail"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder="Enter a new password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter the new password"
            />
          </div>

          <button type="submit" className="primary-btn primary-btn--full">
            Reset Password
          </button>
        </form>
      </div>
    </section>
  )
}

export default ForgotPassword
