import { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

function Pomodoro() {
  const { surface, text, textMuted, border, darkMode } = useTheme()
  const [mode, setMode] = useState('focus') // focus, short, long
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  const modes = {
    focus: { label: 'Focus', time: 25 * 60, color: '#7c6aff' },
    short: { label: 'Short Break', time: 5 * 60, color: '#6affda' },
    long: { label: 'Long Break', time: 15 * 60, color: '#ff6a9e' }
  }

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setIsRunning(false)
            if (mode === 'focus') setSessions(s => s + 1)
            // Browser notification
            if (Notification.permission === 'granted') {
              new Notification('StudySync', {
                body: mode === 'focus' ? 'Focus session done! Take a break.' : 'Break over! Time to focus.',
                icon: '/favicon.ico'
              })
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning, mode])

  const switchMode = (newMode) => {
    setMode(newMode)
    setTimeLeft(modes[newMode].time)
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }

  const reset = () => {
    setTimeLeft(modes[mode].time)
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }

  const requestNotification = () => {
    if (Notification.permission !== 'granted') {
      Notification.requestPermission()
    }
  }

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const seconds = String(timeLeft % 60).padStart(2, '0')
  const progress = ((modes[mode].time - timeLeft) / modes[mode].time) * 100
  const color = modes[mode].color

  // Circle progress
  const radius = 120
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="container py-5">
      <h2 style={{ color: '#7c6aff', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Pomodoro Timer
      </h2>
      <p style={{ color: textMuted, marginBottom: '2rem' }}>
        Stay focused with 25-minute study sessions
      </p>

      <div className="row justify-content-center">
        <div className="col-md-6">

          {/* Mode selector */}
          <div className="d-flex gap-2 mb-4 justify-content-center">
            {Object.entries(modes).map(([key, val]) => (
              <button
                key={key}
                onClick={() => switchMode(key)}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '100px',
                  border: `1px solid ${mode === key ? val.color : border}`,
                  background: mode === key ? `${val.color}22` : 'transparent',
                  color: mode === key ? val.color : textMuted,
                  cursor: 'pointer',
                  fontWeight: mode === key ? 'bold' : 'normal',
                  transition: 'all 0.2s'
                }}
              >
                {val.label}
              </button>
            ))}
          </div>

          {/* Timer circle */}
          <div className="card p-4 text-center mb-4" style={{
            background: surface,
            border: `1px solid ${border}`,
            borderRadius: '20px'
          }}>
            <div style={{ position: 'relative', display: 'inline-block', margin: '0 auto' }}>
              <svg width="280" height="280" style={{ transform: 'rotate(-90deg)' }}>
                {/* Background circle */}
                <circle
                  cx="140" cy="140" r={radius}
                  fill="none"
                  stroke={darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}
                  strokeWidth="12"
                />
                {/* Progress circle */}
                <circle
                  cx="140" cy="140" r={radius}
                  fill="none"
                  stroke={color}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              {/* Time display */}
              <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '3.5rem',
                  fontWeight: 'bold',
                  color: text,
                  fontFamily: 'monospace',
                  lineHeight: 1
                }}>
                  {minutes}:{seconds}
                </div>
                <div style={{ color: color, fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  {modes[mode].label}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="d-flex gap-3 justify-content-center mt-3">
              <button
                onClick={reset}
                style={{
                  width: '48px', height: '48px',
                  borderRadius: '50%',
                  border: `1px solid ${border}`,
                  background: 'transparent',
                  color: textMuted,
                  fontSize: '1.2rem',
                  cursor: 'pointer'
                }}
              >↺</button>

              <button
                onClick={() => {
                  setIsRunning(!isRunning)
                  requestNotification()
                }}
                style={{
                  width: '80px', height: '80px',
                  borderRadius: '50%',
                  border: 'none',
                  background: `linear-gradient(135deg, ${color}, ${color}aa)`,
                  color: '#fff',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  boxShadow: `0 4px 20px ${color}44`,
                  transition: 'transform 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {isRunning ? '⏸' : '▶'}
              </button>

              <button
                onClick={() => switchMode(mode === 'focus' ? 'short' : 'focus')}
                style={{
                  width: '48px', height: '48px',
                  borderRadius: '50%',
                  border: `1px solid ${border}`,
                  background: 'transparent',
                  color: textMuted,
                  fontSize: '1.2rem',
                  cursor: 'pointer'
                }}
              >⏭</button>
            </div>
          </div>

          {/* Sessions counter */}
          <div className="card p-3 text-center mb-4" style={{
            background: surface,
            border: `1px solid ${border}`,
            borderRadius: '16px'
          }}>
            <div style={{ color: textMuted, fontSize: '0.8rem', marginBottom: '0.5rem' }}>
              SESSIONS COMPLETED TODAY
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
              {[...Array(8)].map((_, i) => (
                <div key={i} style={{
                  width: '28px', height: '28px',
                  borderRadius: '50%',
                  background: i < sessions ? '#7c6aff' : (darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)'),
                  border: `2px solid ${i < sessions ? '#7c6aff' : border}`,
                  transition: 'all 0.3s'
                }} />
              ))}
            </div>
            <div style={{ color: text, fontSize: '0.85rem', marginTop: '0.5rem' }}>
              {sessions} / 8 sessions
            </div>
          </div>

          {/* Tips */}
          <div className="card p-3" style={{
            background: 'rgba(124,106,255,0.08)',
            border: '1px solid rgba(124,106,255,0.2)',
            borderRadius: '14px'
          }}>
            <p style={{ color: textMuted, fontSize: '0.82rem', margin: 0, lineHeight: 1.6 }}>
              <strong style={{ color: '#7c6aff' }}>💡 Pomodoro Technique:</strong> Work for 25 minutes, then take a 5-minute break. After 4 sessions, take a longer 15-minute break. This improves focus and reduces mental fatigue.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Pomodoro