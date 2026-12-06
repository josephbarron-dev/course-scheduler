// Navbar with Home / About, plus Login and Register, or the user's name and Logout
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { getUser, clearToken } from '../utils/token'

const NavBar = () => {
  const navigate = useNavigate()
  useLocation() // makes the navbar redraw on every page change, so the links follow the login state
  const user = getUser()

  const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '')

  const handleLogout = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand navbar-dark bg-primary mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">Aurora CS Course Scheduler</Link>
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item"><NavLink className={linkClass} to="/" end>Home</NavLink></li>
          <li className="nav-item"><NavLink className={linkClass} to="/about">About</NavLink></li>
          {user ? (
            <>
              <li className="nav-item"><span className="navbar-text mx-2">Hi, {user.name}</span></li>
              <li className="nav-item">
                <button type="button" className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item"><NavLink className={linkClass} to="/login">Login</NavLink></li>
              <li className="nav-item"><NavLink className={linkClass} to="/register">Register</NavLink></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default NavBar
