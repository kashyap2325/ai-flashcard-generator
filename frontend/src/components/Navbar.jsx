import { Link, NavLink, useNavigate } from 'react-router-dom'
import { isAuthenticated, logoutUser } from '../utils/auth.js'

function Navbar() {
  const navigate = useNavigate()
  const loggedIn = isAuthenticated()

  const handleLogout = () => {
    // Remove dummy auth data so the protected pages become unavailable.
    logoutUser()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          AI Flashcard Generator
        </Link>

        <nav className="navbar__links" aria-label="Main navigation">
          {loggedIn ? (
            <>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
              <NavLink to="/create-set" className="nav-link">
                Create Set
              </NavLink>
              <NavLink to="/generate" className="nav-link">
                Generate
              </NavLink>
              <button type="button" className="nav-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link nav-link--primary">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
