import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Settings() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (!stored || !token) { navigate('/login'); return }
    const parsed = JSON.parse(stored)
    setUser(parsed)
    setName(parsed.name)
    setEmail(parsed.email)
  }, [])

  const handleUpdate = async () => {
    setMessage('')
    setError('')
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await axios.put(
        'http://localhost:5000/api/auth/update',
        { name, email, currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setMessage('Profile updated successfully!')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed!')
    }
    setLoading(false)
  }

  return (
    <div className="container py-5">
      <h2 style={{ color: '#7c6aff', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Settings
      </h2>
      <p style={{ color: '#aaa', marginBottom: '2rem' }}>
        Manage your profile and preferences
      </p>

      <div className="row g-4">
        {/* Profile settings */}
        <div className="col-md-6">
          <div className="card p-4" style={{
            background: '#1a1a2e',
            border: '1px solid rgba(124,106,255,0.2)',
            borderRadius: '16px'
          }}>
            <h5 style={{ color: '#fff', marginBottom: '1.5rem' }}>
              Profile Info
            </h5>

            {message && (
              <div className="alert alert-success py-2">{message}</div>
            )}
            {error && (
              <div className="alert alert-danger py-2">{error}</div>
            )}

            <div className="mb-3">
              <label className="form-label" style={{ color: '#aaa' }}>Full Name</label>
              <input
                type="text"
                className="form-control"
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

            <hr style={{ borderColor: 'rgba(124,106,255,0.2)' }} />

            <h6 style={{ color: '#aaa', marginBottom: '1rem' }}>Change Password</h6>

            <div className="mb-3">
              <label className="form-label" style={{ color: '#aaa' }}>Current Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                style={{
                  background: '#0f0f1a',
                  border: '1px solid rgba(124,106,255,0.3)',
                  color: '#fff',
                  borderRadius: '10px'
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label" style={{ color: '#aaa' }}>New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                style={{
                  background: '#0f0f1a',
                  border: '1px solid rgba(124,106,255,0.3)',
                  color: '#fff',
                  borderRadius: '10px'
                }}
              />
            </div>

            <button
              className="btn w-100"
              onClick={handleUpdate}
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
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Account info */}
        <div className="col-md-6">
          <div className="card p-4 mb-4" style={{
            background: '#1a1a2e',
            border: '1px solid rgba(124,106,255,0.2)',
            borderRadius: '16px'
          }}>
            <h5 style={{ color: '#fff', marginBottom: '1.5rem' }}>Account Info</h5>
            <div className="d-flex align-items-center mb-4">
              <div style={{
                width: '64px', height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c6aff, #ff6a9e)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', fontWeight: 'bold', color: '#fff',
                marginRight: '1rem'
              }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ color: '#fff', fontWeight: 'bold' }}>{user?.name}</div>
                <div style={{ color: '#aaa', fontSize: '0.85rem' }}>{user?.email}</div>
              </div>
            </div>
            <div style={{
              background: 'rgba(124,106,255,0.08)',
              border: '1px solid rgba(124,106,255,0.2)',
              borderRadius: '10px',
              padding: '1rem'
            }}>
              <div className="d-flex justify-content-between mb-2">
                <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Account type</span>
                <span style={{ color: '#7c6aff', fontSize: '0.85rem' }}>Free</span>
              </div>
              <div className="d-flex justify-content-between">
                <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Member since</span>
                <span style={{ color: '#fff', fontSize: '0.85rem' }}>2024</span>
              </div>
            </div>
          </div>

          {/* Danger zone */}
          <div className="card p-4" style={{
            background: '#1a1a2e',
            border: '1px solid rgba(255,100,100,0.2)',
            borderRadius: '16px'
          }}>
            <h5 style={{ color: '#ff6464', marginBottom: '1rem' }}>Danger Zone</h5>
            <p style={{ color: '#aaa', fontSize: '0.85rem' }}>
              Once you delete your account all your data will be permanently removed.
            </p>
            <button
              className="btn w-100"
              style={{
                background: 'rgba(255,100,100,0.15)',
                border: '1px solid rgba(255,100,100,0.3)',
                color: '#ff6464',
                borderRadius: '10px'
              }}
              onClick={() => alert('Delete account feature coming soon!')}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings