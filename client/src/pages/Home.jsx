import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Home() {
  const navigate = useNavigate()
  const { text, textMuted, surface, border } = useTheme()

  return (
    <div style={{ minHeight: '90vh' }}>

      {/* Hero Section */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '5rem 2rem 3rem',
        background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(124,106,255,0.15) 0%, transparent 70%)'
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(124,106,255,0.12)',
          border: '1px solid rgba(124,106,255,0.3)',
          borderRadius: '100px',
          padding: '0.35rem 1.25rem',
          fontSize: '0.78rem',
          color: '#7c6aff',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontWeight: '600',
          marginBottom: '1.5rem'
        }}>
          ◈ AI-Powered Study Planner
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #fff 30%, #7c6aff 70%, #ff6a9e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1.25rem',
          lineHeight: 1.1
        }}>
          StudySync
        </h1>

        <p style={{
          fontSize: '1.15rem',
          color: textMuted,
          maxWidth: '520px',
          lineHeight: '1.8',
          marginBottom: '2.5rem'
        }}>
          Generate smart, personalized study schedules based on your subjects and exam dates. Track progress, build streaks, and ace your exams.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/register')}
            style={{
              padding: '0.85rem 2.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
              border: 'none',
              borderRadius: '12px',
              color: '#fff',
              cursor: 'pointer',
              boxShadow: '0 4px 24px rgba(124,106,255,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(124,106,255,0.5)'
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(124,106,255,0.4)'
            }}
          >
            Get Started Free →
          </button>
          <button
            onClick={() => navigate('/login')}
            style={{
              padding: '0.85rem 2.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              background: 'transparent',
              border: '1px solid rgba(124,106,255,0.4)',
              borderRadius: '12px',
              color: '#7c6aff',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(124,106,255,0.1)'}
            onMouseOut={e => e.currentTarget.style.background = 'transparent'}
          >
            Login
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="container pb-5">
        <div className="row g-4">
          {[
            { icon: '📅', title: 'Smart Scheduling', desc: 'AI generates a day-by-day study plan based on your exam dates and available hours.', color: '#7c6aff' },
            { icon: '📊', title: 'Progress Tracking', desc: 'Visualize your study hours and days with beautiful Chart.js graphs.', color: '#6affda' },
            { icon: '🔥', title: 'Study Streaks', desc: 'Build consistent study habits with daily check-ins and milestone rewards.', color: '#ff6a9e' },
            { icon: '⏱️', title: 'Pomodoro Timer', desc: 'Stay focused with 25-minute sessions and built-in break reminders.', color: '#ffd966' },
            { icon: '🔒', title: 'Secure Auth', desc: 'JWT-based authentication with bcrypt password hashing keeps your data safe.', color: '#ff9966' },
            { icon: '☁️', title: 'Cloud Storage', desc: 'All your plans are saved to MongoDB Atlas and accessible anywhere.', color: '#66aaff' },
          ].map((f, i) => (
            <div className="col-md-4 col-sm-6" key={i}>
              <div className="card p-4 h-100" style={{
                background: surface,
                border: `1px solid ${border}`,
                borderRadius: '16px',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'default'
              }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = `0 8px 32px ${f.color}22`
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{
                  width: '48px', height: '48px',
                  borderRadius: '12px',
                  background: `${f.color}22`,
                  border: `1px solid ${f.color}44`,
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  marginBottom: '1rem'
                }}>
                  {f.icon}
                </div>
                <h5 style={{ color: text, fontWeight: '700', marginBottom: '0.5rem' }}>
                  {f.title}
                </h5>
                <p style={{ color: textMuted, fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home