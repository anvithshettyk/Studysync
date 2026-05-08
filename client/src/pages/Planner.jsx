import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Planner() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [dailyHours, setDailyHours] = useState(4)
  const [startDate, setStartDate] = useState('')
  const [subjects, setSubjects] = useState([
    { name: '', examDate: '' }
  ])
  const [loading, setLoading] = useState(false)

  const addSubject = () => {
    setSubjects([...subjects, { name: '', examDate: '' }])
  }

  const removeSubject = (index) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const updateSubject = (index, field, value) => {
    const updated = [...subjects]
    updated[index][field] = value
    setSubjects(updated)
  }

  const handleSubmit = async () => {
    if (!name || !startDate || subjects.some(s => !s.name || !s.examDate)) {
      alert('Please fill in all fields!')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/plan', {
        name,
        dailyHours,
        startDate,
        subjects
      })
      navigate('/schedule', { state: { plan: response.data } })
    } catch (error) {
      alert('Something went wrong. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div style={{
      maxWidth: '700px',
      margin: '2rem auto',
      padding: '2rem'
    }}>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#7c6aff',
        marginBottom: '2rem'
      }}>
        Create Your Study Plan
      </h2>

      {/* Name */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>Your Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Anvith"
          style={inputStyle}
        />
      </div>

      {/* Daily Hours */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>Daily Study Hours: {dailyHours}</label>
        <input
          type="range"
          min="1"
          max="12"
          value={dailyHours}
          onChange={e => setDailyHours(e.target.value)}
          style={{ width: '100%' }}
        />
      </div>

      {/* Start Date */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          style={inputStyle}
        />
      </div>

      {/* Subjects */}
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa' }}>Subjects & Exam Dates</label>
        {subjects.map((subject, index) => (
          <div key={index} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 40px',
            gap: '0.5rem',
            marginBottom: '0.75rem'
          }}>
            <input
              type="text"
              placeholder="Subject name"
              value={subject.name}
              onChange={e => updateSubject(index, 'name', e.target.value)}
              style={inputStyle}
            />
            <input
              type="date"
              value={subject.examDate}
              onChange={e => updateSubject(index, 'examDate', e.target.value)}
              style={inputStyle}
            />
            <button
              onClick={() => removeSubject(index)}
              style={{
                background: 'rgba(255,100,100,0.2)',
                border: '1px solid rgba(255,100,100,0.3)',
                borderRadius: '8px',
                color: '#ff6464',
                fontSize: '1.2rem'
              }}
            >×</button>
          </div>
        ))}
        <button onClick={addSubject} style={addButtonStyle}>
          + Add Subject
        </button>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: '100%',
          padding: '1rem',
          fontSize: '1rem',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
          border: 'none',
          borderRadius: '12px',
          color: '#fff',
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? 'Generating...' : '✦ Generate My Study Plan'}
      </button>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  background: '#1a1a2e',
  border: '1px solid rgba(124,106,255,0.3)',
  borderRadius: '10px',
  color: '#fff',
  fontSize: '0.95rem'
}

const addButtonStyle = {
  width: '100%',
  padding: '0.65rem',
  background: 'transparent',
  border: '1px dashed rgba(124,106,255,0.4)',
  borderRadius: '10px',
  color: '#7c6aff',
  fontSize: '0.85rem'
}

export default Planner