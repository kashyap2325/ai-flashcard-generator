import { useState } from 'react'
import { saveFlashcardSet } from '../utils/auth.js'

const initialForm = {
  title: '',
  subject: '',
  description: '',
}

function CreateSet() {
  const [formData, setFormData] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!formData.title.trim() || !formData.subject.trim() || !formData.description.trim()) {
      setError('Please complete all fields before saving the set.')
      return
    }

    // Save the flashcard set locally so the dashboard can count it later.
    saveFlashcardSet({
      title: formData.title.trim(),
      subject: formData.subject.trim(),
      description: formData.description.trim(),
      createdAt: new Date().toISOString(),
    })

    setMessage('Flashcard set saved successfully.')
    setFormData(initialForm)
  }

  return (
    <section className="form-shell">
      <div className="auth-card">
        <h1>Create Flashcard Set</h1>
        <p className="muted-text">Keep it simple. The data is stored in localStorage only.</p>

        {error ? <div className="alert alert--error">{error}</div> : null}
        {message ? <div className="alert alert--success">{message}</div> : null}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="title">Set Title</label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              type="text"
              placeholder="Example: Biology Basics"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              type="text"
              placeholder="Example: Science"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a short description for this set"
            />
          </div>

          <button type="submit" className="primary-btn primary-btn--full">
            Save Flashcard Set
          </button>
        </form>
      </div>
    </section>
  )
}

export default CreateSet
