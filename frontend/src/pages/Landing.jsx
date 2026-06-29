import { Link } from 'react-router-dom'

function Landing() {
  return (
    <section className="hero">
      <div>
        <span className="hero__badge">Beginner-friendly demo</span>
        <h1 className="hero__title">AI Flashcard Generator</h1>
        <p className="hero__tagline">Turn your notes into smart flashcards using AI</p>
        <p className="hero__desc">
          Organize your notes, create flashcard sets, and preview simple question-answer cards
          in a clean frontend built for learning and practice.
        </p>

        <div className="hero__actions">
          <Link to="/login" className="primary-btn">
            Login
          </Link>
          <Link to="/register" className="secondary-btn">
            Get Started
          </Link>
        </div>

        <ul className="feature-list">
          <li>Create a dummy account with localStorage.</li>
          <li>Protect dashboard pages with a simple route check.</li>
          <li>Generate sample flashcards from your notes.</li>
        </ul>
      </div>

      <div className="hero__panel">
        <div className="hero__panel-card">
          <p className="hero__panel-label">What this app does</p>
          <h2>Fast practice, simple workflow</h2>
          <p>
            Register, log in, create a flashcard set, and generate sample cards without any
            backend or AI API.
          </p>
        </div>
        <div className="hero__panel-card hero__panel-card--accent">
          <p className="hero__panel-label">Flow</p>
          <p>Landing &rarr; Register &rarr; Login &rarr; Dashboard &rarr; Create Set &rarr; Generate</p>
        </div>
      </div>
    </section>
  )
}

export default Landing
