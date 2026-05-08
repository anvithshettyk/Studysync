import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

function Streak() {
  const { surface, text, textMuted, border } = useTheme()
  const [streak, setStreak] = useState(0)
  const [checkedIn, setCheckedIn] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('streakData')) || {
      streak: 0,
      lastCheckIn: null,
      history: []
    }

    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()

    if (saved.lastCheckIn === today) {
      setCheckedIn(true)
      setStreak(saved.streak)
    } else if (saved.lastCheckIn !== yesterday) {
      // Streak broken
      saved.streak = 0
    }

    setStreak(saved.streak)
    setHistory(saved.history || [])
  }, [])

  const handleCheckIn = () => {
    const today = new Date().toDateString()
    const saved = JSON.parse(localStorage.getItem('streakData')) || {
      streak: 0, lastCheckIn: null, history: []
    }

    const newStreak = saved.streak + 1
    const newHistory = [
      { date: today, done: true },
      ...saved.history.slice(0, 29)
    ]

    const updated = {
      streak: newStreak,
      lastCheckIn: today,
      history: newHistory
    }

    localStorage.setItem('streakData', JSON.stringify(updated))
    setStreak(newStreak)
    setCheckedIn(true)
    setHistory(newHistory)

    if (Notification.permission === 'granted') {
      new Notification('StudySync 🔥', {
        body: `You're on a ${newStreak} day streak! Keep it up!`
      })
    } else {
      Notification.requestPermission()
    }
  }

  const getStreakMessage = () => {
    if (streak === 0) return "Start your streak today!"
    if (streak < 3) return "Good start! Keep going!"
    if (streak < 7) return "You're building a habit!"
    if (streak < 14) return "One week strong! 🔥"
    if (streak < 30) return "Unstoppable! 💪"
    return "Legendary streak! 🏆"
  }

  const getStreakEmoji = () => {
    if (streak === 0) return "😴"
    if (streak < 3) return "🌱"
    if (streak < 7) return "🔥"
    if (streak < 14) return "⚡"
    if (streak < 30) return "💎"
    return "🏆"
  }

  // Last 7 days for mini calendar
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000)
    const dateStr = d.toDateString()
    const done = history.some(h => h.date === dateStr)
    return { date: d, done }
  })

  return (
    <div className="container py-5">
      <h2 style={{ color: '#7c6aff', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Study Streak
      </h2>
      <p style={{ color: textMuted, marginBottom: '2rem' }}>
        Check in every day to keep your streak alive!
      </p>

      <div className="row g-4">

        {/* Main streak card */}
        <div className="col-md-5">
          <div className="card p-4 text-center" style={{
            background: surface,
            border: '1px solid rgba(124,106,255,0.3)',
            borderRadius: '20px'
          }}>
            <div style={{ fontSize: '5rem', marginBottom: '0.5rem' }}>
              {getStreakEmoji()}
            </div>
            <div style={{
              fontSize: '5rem', fontWeight: 'bold',
              background: 'linear-gradient(135deg, #7c6aff, #ff6a9e)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1
            }}>
              {streak}
            </div>
            <div style={{ color: textMuted, fontSize: '0.85rem', marginTop: '0.25rem' }}>
              DAY STREAK
            </div>
            <div style={{ color: text, fontSize: '1rem', margin: '1rem 0' }}>
              {getStreakMessage()}
            </div>

            {checkedIn ? (
              <div style={{
                background: 'rgba(106,255,218,0.1)',
                border: '1px solid rgba(106,255,218,0.3)',
                borderRadius: '12px',
                padding: '0.75rem',
                color: '#6affda',
                fontWeight: 'bold'
              }}>
                ✓ Checked in today!
              </div>
            ) : (
              <button
                onClick={handleCheckIn}
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(124,106,255,0.4)'
                }}
              >
                🔥 Check In Today
              </button>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="col-md-7">

          {/* Last 7 days */}
          <div className="card p-4 mb-4" style={{
            background: surface,
            border: `1px solid ${border}`,
            borderRadius: '16px'
          }}>
            <h6 style={{ color: text, marginBottom: '1rem' }}>Last 7 Days</h6>
            <div className="d-flex justify-content-between">
              {last7Days.map((day, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '40px', height: '40px',
                    borderRadius: '50%',
                    background: day.done
                      ? 'linear-gradient(135deg, #7c6aff, #ff6a9e)'
                      : 'rgba(255,255,255,0.05)',
                    border: `2px solid ${day.done ? '#7c6aff' : border}`,
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 0.35rem',
                    fontSize: '1rem'
                  }}>
                    {day.done ? '✓' : ''}
                  </div>
                  <div style={{ color: textMuted, fontSize: '0.7rem' }}>
                    {day.date.toLocaleDateString('en', { weekday: 'short' })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestone cards */}
          <div className="card p-4" style={{
            background: surface,
            border: `1px solid ${border}`,
            borderRadius: '16px'
          }}>
            <h6 style={{ color: text, marginBottom: '1rem' }}>Milestones</h6>
            <div className="row g-2">
              {[
                { days: 3, label: '3 Day Streak', emoji: '🌱' },
                { days: 7, label: '1 Week', emoji: '🔥' },
                { days: 14, label: '2 Weeks', emoji: '⚡' },
                { days: 30, label: '1 Month', emoji: '💎' },
                { days: 60, label: '2 Months', emoji: '🚀' },
                { days: 100, label: '100 Days', emoji: '🏆' }
              ].map((m, i) => (
                <div className="col-4" key={i}>
                  <div style={{
                    background: streak >= m.days
                      ? 'rgba(124,106,255,0.15)'
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${streak >= m.days
                      ? 'rgba(124,106,255,0.4)'
                      : border}`,
                    borderRadius: '12px',
                    padding: '0.75rem',
                    textAlign: 'center',
                    opacity: streak >= m.days ? 1 : 0.5
                  }}>
                    <div style={{ fontSize: '1.5rem' }}>{m.emoji}</div>
                    <div style={{ color: text, fontSize: '0.7rem', marginTop: '0.2rem' }}>
                      {m.label}
                    </div>
                    {streak >= m.days && (
                      <div style={{ color: '#7c6aff', fontSize: '0.65rem' }}>Achieved!</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Streak