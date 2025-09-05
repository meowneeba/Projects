import { Link, useLocation } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../contexts/AuthContext'

export default function Header() {
  const { user } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.profile-dropdown')) {
        setShowProfileDropdown(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location = '/'
  }

  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src="/logo-01.png" className="logo-image" alt="3D Decor Studio Logo" />
        </Link>
      </div>

      <div className="menu-toggle" onClick={() => setOpen(!open)}>☰</div>

      <nav className={open ? 'nav-menu active' : 'nav-menu'}>
        {!user || user.role !== 'admin' ? (
          <>
            <Link to="/howitworks" className={location.pathname === '/howitworks' ? 'active' : ''}>
              How it Works
            </Link>
            <Link to="/plans" className={location.pathname === '/plans' ? 'active' : ''}>
              Buy Subscription
            </Link>
            <Link to="/category" className={location.pathname === '/category' ? 'active' : ''}>
              Design
            </Link>
          </>
        ) : null}
        {user ? (
          <>
            {user.role === 'admin' && (
              <>
                <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>
                  Admin
                </Link>
                <Link to="/admin/add" className={location.pathname === '/admin/add' ? 'active' : ''}>
                  Add Template
                </Link>
              </>
            )}
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              Dashboard
            </Link>
            <div className="profile-dropdown">
              <div 
                className="profile-icon"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className={`profile-dropdown-content ${showProfileDropdown ? 'show' : ''}`}>
                <Link to="/profile">Profile</Link>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="auth-buttons-container">
              <Link to="/login" className="login-btn">
                Login
              </Link>
              <Link to="/signup" className="signup-btn">
                Sign Up
              </Link>
            </div>
          </>
        )}
      </nav>
    </header>
  )
}