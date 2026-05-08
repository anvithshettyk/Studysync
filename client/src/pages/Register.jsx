import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    setError('')
    if (!name || !email || !password) {
      setError('Please fill in all fields!')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters!')
      return
    }
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password
      })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed!')
    }
    setLoading(false)
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card p-4 shadow" style={{
        width: '100%',
        maxWidth: '420px',
        background: '#1a1a2e',
        border: '1px solid rgba(124,106,255,0.3)',
        borderRadius: '16px'
      }}>
        <h2 className="text-center mb-4" style={{ color: '#7c6aff' }}>
          Create Account
        </h2>
        <p className="text-center mb-4" style={{ color: '#aaa' }}>
          Join StudySync today
        </p>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label" style={{ color: '#aaa' }}>Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Anvith Shetty"
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              background: '#0f0f1a',
              border: '1px solid rgba(124,106,255,0.3)',
              color: '#fff',
              borderRadius: '10px'
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" style={{ color: '#aaa' }}>Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="anvith@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              background: '#0f0f1a',
              border: '1px solid rgba(124,106,255,0.3)',
              color: '#fff',
              borderRadius: '10px'
            }}
          />
        </div>

        <div className="mb-4">
          <label className="form-label" style={{ color: '#aaa' }}>Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Min 6 characters"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              background: '#0f0f1a',
              border: '1px solid rgba(124,106,255,0.3)',
              color: '#fff',
              borderRadius: '10px'
            }}
          />
        </div>

        <button
          className="btn w-100 mb-3"
          onClick={handleRegister}
          disabled={loading}
          style={{
            background: 'linear-gradient(135deg, #7c6aff, #9b6aff)',
            color: '#fff',
            borderRadius: '10px',
            padding: '0.75rem',
            fontWeight: 'bold',
            border: 'none'
          }}
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p className="text-center" style={{ color: '#aaa' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#7c6aff' }}>Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register