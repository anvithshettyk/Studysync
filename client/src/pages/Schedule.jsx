import { useLocation, useNavigate } from 'react-router-dom'

function Schedule() {
  const location = useLocation()
  const navigate = useNavigate()
  const plan = location.state?.plan

  if (!plan) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2 style={{ color: '#7c6aff' }}>No plan found!</h2>
        <button
          onClick={() => navigate('/planner')}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 2rem',
            background: '#7c6aff',
            border: 'none',
            borderRadius: '10px',
            color: '#fff',
            fontSize: '1rem'
          }}
        >
          Go Back to Planner
        </button>
      </div>
    )
  }

  return (
    <div style={{
      maxWidth: '800px',
      margin: '2rem auto',
      padding: '2rem'
    }}>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#7c6aff',
        marginBottom: '0.5rem'
      }}>
        {plan.studentName}'s Study Plan
      </h2>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        {[
          { label: 'Study Days', value: plan.totalDays },
          { label: 'Total Hours', value: plan.totalHours + 'h' },
          { label: 'Subjects', value: plan.subjectCount }
        ].map((stat, i) => (
          <div key={i} style={{
            background: '#1a1a2e',
            border: '1px solid rgba(124,106,255,0.3)',
            borderRadius: '14px',
            padding: '1.2rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '1.8rem',
              fontWeight: 'bold',
              color: '#7c6aff'
            }}>{stat.value}</div>
            <div style={{
              fontSize: '0.75rem',
              color: '#aaa',
              marginTop: '0.3rem'
            }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Days */}
      {plan.days.map((day, i) => (
        <div key={i} style={{
          background: '#1a1a2e',
          border: '1px solid rgba(124,106,255,0.2)',
          borderRadius: '16px',
          marginBottom: '1rem',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 1.25rem',
            borderBottom: '1px solid rgba(124,106,255,0.1)'
          }}>
            <span style={{ fontWeight: 'bold' }}>{day.date} — {day.dayName}</span>
            <span style={{
              fontSize: '0.78rem',
              color: '#6affda',
              background: 'rgba(106,255,218,0.1)',
              padding: '0.2rem 0.65rem',
              borderRadius: '100px'
            }}>{day.totalHours}h</span>
          </div>

          <div style={{ padding: '1rem 1.25rem' }}>
            {day.sessions.map((session, j) => (
              <div key={j} style={{
                display: 'flex',
                gap: '1rem',
                padding: '0.75rem 0',
                borderBottom: j < day.sessions.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
              }}>
                <div style={{
                  fontSize: '0.72rem',
                  color: '#aaa',
                  minWidth: '80px',
                  paddingTop: '2px'
                }}>
                  {session.startTime}–{session.endTime}
                </div>
                <div>
                  <div style={{ fontWeight: '500', marginBottom: '0.2rem' }}>
                    {session.subject}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#aaa' }}>
                    {session.topic}
                  </div>
                  <span style={{
                    fontSize: '0.68rem',
                    padding: '0.18rem 0.55rem',
                    borderRadius: '100px',
                    background: 'rgba(124,106,255,0.15)',
                    border: '1px solid rgba(124,106,255,0.3)',
                    color: '#a599ff',
                    marginTop: '0.3rem',
                    display: 'inline-block'
                  }}>{session.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Tip */}
      {plan.tip && (
        <div style={{
          background: 'rgba(124,106,255,0.08)',
          border: '1px solid rgba(124,106,255,0.2)',
          borderRadius: '12px',
          padding: '1rem 1.25rem',
          color: '#aaa',
          fontSize: '0.85rem',
          lineHeight: '1.6'
        }}>
          <strong style={{ color: '#7c6aff' }}>💡 Study Tip:</strong> {plan.tip}
        </div>
      )}

      <button
        onClick={() => navigate('/planner')}
        style={{
          marginTop: '1.5rem',
          width: '100%',
          padding: '1rem',
          background: 'transparent',
          border: '1px solid rgba(124,106,255,0.3)',
          borderRadius: '12px',
          color: '#7c6aff',
          fontSize: '1rem',
          cursor: 'pointer'
        }}
      >
        ← Create New Plan
      </button>
    </div>
  )
}

export default Schedule