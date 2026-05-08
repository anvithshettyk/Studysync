import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('user'))
  const { darkMode, toggleTheme, navBg, text, border } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  const linkStyle = (path) => ({
    color: isActive(path) ? '#7c6aff' : text,
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: isActive(path) ? '600' : '400',
    padding: '0.3rem 0',
    borderBottom: isActive(path) ? '2px solid #7c6aff' : '2px solid transparent',
    transition: 'all 0.2s'
  })

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      background: navBg,
      borderBottom: `1px solid ${border}`,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s'
    }}>
      {/* Logo */}
      <Link to="/" style={{
        fontSize: '1.4rem',
        fontWeight: '800',
        background: 'linear-gradient(135deg, #7c6aff, #ff6a9e)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textDecoration: 'none',
        letterSpacing: '-0.02em'
      }}>
        StudySync
      </Link>

      {/* Desktop Links */}
      <div style={{
        display: 'flex', gap: '1.75rem',
        alignItems: 'center'
      }} className="d-none d-md-flex">
        <Link to="/" style={linkStyle('/')}>Home</Link>
        {user ? (
          <>
            <Link to="/dashboard" style={linkStyle('/dashboard')}>Dashboard</Link>
            <Link to="/planner" style={linkStyle('/planner')}>Planner</Link>
            <Link to="/progress" style={linkStyle('/progress')}>Progress</Link>
            <Link to="/pomodoro" style={linkStyle('/pomodoro')}>Timer</Link>
            <Link to="/streak" style={linkStyle('/streak')}>Streak 🔥</Link>
            <Link to="/settings" style={linkStyle('/settings')}>Settings</Link>

            {/* Theme toggle */}
            <button onClick={toggleTheme} style={{
              background: 'transparent',
              border: `1px solid ${border}`,
              color: text,
              borderRadius: '8px',
              padding: '0.3rem 0.65rem',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s'
            }}>
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* User badge */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(124,106,255,0.1)',
              border: '1px solid rgba(124,106,255,0.2)',
              borderRadius: '100px',
              padding: '0.3rem 0.75rem 0.3rem 0.4rem',
              cursor: 'pointer'
            }} onClick={handleLogout} title="Click to logout">
              <div style={{
                width: '26px', height: '26px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c6aff, #ff6a9e)',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 'bold', color: '#fff'
              }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ color: text, fontSize: '0.82rem', fontWeight: '500' }}>
                {user?.name?.split(' ')[0]}
              </span>
            </div>
          </>
        ) : (
          <>
            <button onClick={toggleTheme} style={{
              background: 'transparent',
              border: `1px solid ${border}`,
              color: text,
              borderRadius: '8px',
              padding: '0.3rem 0.65rem',
              cursor: 'pointer',
              fontSize: '1rem'
            }}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link to="/login" style={linkStyle('/login')}>Login</Link>
            <Link to="/register" style={{
              background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
              color: '#fff',
              textDecoration: 'none',
              padding: '0.45rem 1.25rem',
              borderRadius: '8px',
              fontSize: '0.88rem',
              fontWeight: '600',
              boxShadow: '0 2px 12px rgba(124,106,255,0.3)',
              transition: 'all 0.2s'
            }}>
              Get Started
            </Link>
          </>
        )}
      </div>

      {/* Mobile hamburger */}
      <button
        className="d-md-none"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: 'transparent',
          border: `1px solid ${border}`,
          color: text,
          borderRadius: '8px',
          padding: '0.4rem 0.65rem',
          cursor: 'pointer',
          fontSize: '1.1rem'
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%', left: 0, right: 0,
          background: navBg,
          borderBottom: `1px solid ${border}`,
          padding: '1rem 2rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
          zIndex: 99
        }}>
          <Link to="/" style={linkStyle('/')} onClick={() => setMenuOpen(false)}>Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" style={linkStyle('/dashboard')} onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/planner" style={linkStyle('/planner')} onClick={() => setMenuOpen(false)}>Planner</Link>
              <Link to="/progress" style={linkStyle('/progress')} onClick={() => setMenuOpen(false)}>Progress</Link>
              <Link to="/pomodoro" style={linkStyle('/pomodoro')} onClick={() => setMenuOpen(false)}>Timer</Link>
              <Link to="/streak" style={linkStyle('/streak')} onClick={() => setMenuOpen(false)}>Streak 🔥</Link>
              <Link to="/settings" style={linkStyle('/settings')} onClick={() => setMenuOpen(false)}>Settings</Link>
              <button onClick={handleLogout} style={{
                background: 'rgba(255,100,100,0.15)',
                border: '1px solid rgba(255,100,100,0.3)',
                color: '#ff6464', borderRadius: '8px',
                padding: '0.5rem', cursor: 'pointer'
              }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle('/login')} onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" style={linkStyle('/register')} onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar