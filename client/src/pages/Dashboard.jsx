import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useTheme } from '../context/ThemeContext'

function Dashboard() {
  const navigate = useNavigate()
  const { surface, text, textMuted, border, darkMode } = useTheme()
  const [user, setUser] = useState(null)
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (!stored || !token) { navigate('/login'); return }
    setUser(JSON.parse(stored))
    fetchPlans(token)
  }, [])

  const fetchPlans = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/plan', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPlans(res.data)
    } catch (err) {
      console.log(err)
    }
    setLoading(false)
  }

  const streak = parseInt(localStorage.getItem('streak') || '0')

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
        <div className="spinner-border" style={{ color: '#7c6aff' }} role="status" />
      </div>
    )
  }

  const quickActions = [
    { icon: '📚', title: 'Create New Plan', desc: 'Generate a smart study schedule', link: '/planner', color: '#7c6aff' },
    { icon: '📊', title: 'View Progress', desc: 'Check your study charts', link: '/progress', color: '#6affda' },
    { icon: '⏱️', title: 'Pomodoro Timer', desc: 'Start a focus session', link: '/pomodoro', color: '#ff6a9e' },
    { icon: '🔥', title: 'Study Streak', desc: `Current streak: ${streak} days`, link: '/streak', color: '#ffd966' },
  ]

  return (
    <div className="container py-5">

      {/* Welcome header */}
      <div className="d-flex justify-content-between align-items-start mb-5 flex-wrap gap-3">
        <div>
          <h2 style={{ color: text, fontWeight: '800', marginBottom: '0.25rem' }}>
            Welcome back, <span style={{ color: '#7c6aff' }}>{user?.name?.split(' ')[0]}</span>! 👋
          </h2>
          <p style={{ color: textMuted, margin: 0 }}>
            Here's your study overview for today
          </p>
        </div>
        <Link to="/planner" style={{
          background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
          color: '#fff', textDecoration: 'none',
          padding: '0.65rem 1.5rem',
          borderRadius: '10px', fontWeight: '600',
          fontSize: '0.9rem',
          boxShadow: '0 4px 16px rgba(124,106,255,0.35)'
        }}>
          + New Plan
        </Link>
      </div>

      {/* Stats cards */}
      <div className="row g-4 mb-4">
        {[
          { label: 'Total Plans', value: plans.length, icon: '📋', color: '#7c6aff' },
          { label: 'Study Days', value: plans.reduce((a, p) => a + (p.totalDays || 0), 0), icon: '📅', color: '#6affda' },
          { label: 'Total Hours', value: plans.reduce((a, p) => a + (p.totalHours || 0), 0) + 'h', icon: '⏰', color: '#ff6a9e' },
          { label: 'Day Streak', value: streak + ' 🔥', icon: '🔥', color: '#ffd966' },
        ].map((stat, i) => (
          <div className="col-6 col-md-3" key={i}>
            <div className="card p-3" style={{
              background: surface,
              border: `1px solid ${stat.color}33`,
              borderRadius: '16px',
              transition: 'transform 0.2s'
            }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', color: stat.color, lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ color: textMuted, fontSize: '0.78rem', marginTop: '0.25rem' }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <h5 style={{ color: text, marginBottom: '1rem', fontWeight: '700' }}>Quick Actions</h5>
      <div className="row g-3 mb-5">
        {quickActions.map((action, i) => (
          <div className="col-6 col-md-3" key={i}>
            <Link to={action.link} className="text-decoration-none">
              <div className="card p-3 h-100" style={{
                background: surface,
                border: `1px solid ${action.color}33`,
                borderRadius: '14px',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
              }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = `0 8px 24px ${action.color}22`
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{action.icon}</div>
                <div style={{ color: action.color, fontWeight: '700', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  {action.title}
                </div>
                <div style={{ color: textMuted, fontSize: '0.75rem' }}>
                  {action.desc}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Recent plans */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 style={{ color: text, fontWeight: '700', margin: 0 }}>Recent Plans</h5>
        <Link to="/progress" style={{ color: '#7c6aff', fontSize: '0.85rem', textDecoration: 'none' }}>
          View all →
        </Link>
      </div>

      {plans.length === 0 ? (
        <div className="card p-5 text-center" style={{
          background: surface,
          border: `1px solid ${border}`,
          borderRadius: '16px'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
          <p style={{ color: textMuted, marginBottom: '1rem' }}>
            No plans yet! Create your first study plan.
          </p>
          <Link to="/planner" style={{
            display: 'inline-block',
            background: '#7c6aff', color: '#fff',
            textDecoration: 'none',
            padding: '0.65rem 1.5rem',
            borderRadius: '10px', fontWeight: '600'
          }}>
            Create Plan
          </Link>
        </div>
      ) : (
        <div className="row g-3">
          {plans.slice(0, 4).map((plan, i) => (
            <div className="col-md-6" key={i}>
              <div className="card p-4" style={{
                background: surface,
                border: `1px solid ${border}`,
                borderRadius: '16px',
                transition: 'transform 0.2s'
              }}
                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 style={{ color: text, fontWeight: '700', margin: 0 }}>
                    {plan.studentName}'s Plan
                  </h6>
                  <span style={{
                    background: 'rgba(124,106,255,0.15)',
                    color: '#7c6aff',
                    padding: '0.18rem 0.65rem',
                    borderRadius: '100px',
                    fontSize: '0.72rem',
                    fontWeight: '600'
                  }}>
                    {plan.totalDays} days
                  </span>
                </div>
                <p style={{ color: textMuted, fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                  {plan.subjects?.map(s => s.name).join(' · ')}
                </p>
                <div className="d-flex gap-3">
                  <span style={{ color: '#6affda', fontSize: '0.78rem' }}>
                    ⏰ {plan.totalHours}h total
                  </span>
                  <span style={{ color: textMuted, fontSize: '0.78rem' }}>
                    📅 {new Date(plan.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard