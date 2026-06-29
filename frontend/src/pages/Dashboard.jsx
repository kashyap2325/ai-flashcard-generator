import { Link, useNavigate } from 'react-router-dom'
import { getDashboardStats, getLoggedInUser, logoutUser } from '../utils/auth.js'

function Dashboard() {
  const navigate = useNavigate()
  const user = getLoggedInUser()
  const stats = getDashboardStats()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <section className="dashboard">
      <div className="dashboard__header">
        <div>
          <span className="hero__badge">Protected area</span>
          <h1>Welcome back, {user?.name || 'User'}</h1>
          <p className="muted-text">
            This is your simple dashboard for managing flashcard sets and sample generations.
          </p>
        </div>

        <div className="actions-row">
          <Link to="/create-set" className="secondary-btn">
            Create Flashcard Set
          </Link>
          <Link to="/generate" className="primary-btn">
            Generate Flashcards
          </Link>
          <button type="button" className="nav-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="stat-grid">
        <article className="stat-card">
          <p className="stat-card__label">Total Flashcard Sets</p>
          <h2>{stats.totalFlashcardSets}</h2>
        </article>
        <article className="stat-card">
          <p className="stat-card__label">Total Flashcards</p>
          <h2>{stats.totalFlashcards}</h2>
        </article>
        <article className="stat-card">
          <p className="stat-card__label">AI Generations</p>
          <h2>{stats.aiGenerations}</h2>
        </article>
      </div>
    </section>
  )
}

export default Dashboard
