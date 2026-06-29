import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveRegisteredUser } from '../utils/auth.js'

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

function Register() {
  const [formData, setFormData] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError('Please fill in all fields.')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    // Save the registered user in localStorage for the dummy login step.
    saveRegisteredUser({
      name: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    })

    setMessage('Registration successful. Please log in.')
    setFormData(initialForm)
    navigate('/login', {
      state: { message: 'Registration successful. Please log in.' },
    })
  }

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <h1>Create your account</h1>
        <p className="muted-text">Register to access the protected flashcard dashboard.</p>

        {error ? <div className="alert alert--error">{error}</div> : null}
        {message ? <div className="alert alert--success">{message}</div> : null}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              type="text"
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              type="password"
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              type="password"
              placeholder="Re-enter your password"
            />
          </div>

          <button type="submit" className="primary-btn primary-btn--full">
            Register
          </button>
        </form>
      </div>
    </section>
  )
}

export default Register
