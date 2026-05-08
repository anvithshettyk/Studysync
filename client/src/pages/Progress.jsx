import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Progress() {
  const navigate = useNavigate()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { navigate('/login'); return }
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

  // Build chart data from plans
  const last7Plans = plans.slice(0, 7).reverse()

  const lineData = {
    labels: last7Plans.map((p, i) => `Plan ${i + 1}`),
    datasets: [
      {
        label: 'Study Hours',
        data: last7Plans.map(p => p.totalHours),
        borderColor: '#7c6aff',
        backgroundColor: 'rgba(124,106,255,0.15)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#7c6aff',
        pointRadius: 5
      }
    ]
  }

  const barData = {
    labels: last7Plans.map((p, i) => `Plan ${i + 1}`),
    datasets: [
      {
        label: 'Study Days',
        data: last7Plans.map(p => p.totalDays),
        backgroundColor: 'rgba(106,255,218,0.6)',
        borderColor: '#6affda',
        borderWidth: 1,
        borderRadius: 8
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#aaa' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#aaa' },
        grid: { color: 'rgba(255,255,255,0.05)' }
      },
      y: {
        ticks: { color: '#aaa' },
        grid: { color: 'rgba(255,255,255,0.05)' }
      }
    }
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
        <div className="spinner-border" style={{ color: '#7c6aff' }} role="status" />
      </div>
    )
  }

  return (
    <div className="container py-5">
      <h2 style={{ color: '#7c6aff', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Your Progress
      </h2>
      <p style={{ color: '#aaa', marginBottom: '2rem' }}>
        Track your study hours and days across all plans
      </p>

      {plans.length === 0 ? (
        <div className="card p-5 text-center" style={{
          background: '#1a1a2e',
          border: '1px solid rgba(124,106,255,0.2)',
          borderRadius: '16px'
        }}>
          <p style={{ color: '#aaa' }}>No plans yet! Create a plan to see your progress.</p>
        </div>
      ) : (
        <>
          {/* Stats row */}
          <div className="row g-4 mb-5">
            {[
              { label: 'Total Plans', value: plans.length, color: '#7c6aff' },
              { label: 'Avg Hours/Plan', value: Math.round(plans.reduce((a, p) => a + p.totalHours, 0) / plans.length) + 'h', color: '#ff6a9e' },
              { label: 'Avg Days/Plan', value: Math.round(plans.reduce((a, p) => a + p.totalDays, 0) / plans.length), color: '#6affda' },
              { label: 'Total Subjects', value: plans.reduce((a, p) => a + (p.subjects?.length || 0), 0), color: '#ffd966' },
            ].map((stat, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div className="card p-3 text-center" style={{
                  background: '#1a1a2e',
                  border: `1px solid ${stat.color}33`,
                  borderRadius: '16px'
                }}>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: stat.color }}>
                    {stat.value}
                  </div>
                  <div style={{ color: '#aaa', fontSize: '0.78rem' }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Line chart */}
          <div className="card p-4 mb-4" style={{
            background: '#1a1a2e',
            border: '1px solid rgba(124,106,255,0.2)',
            borderRadius: '16px'
          }}>
            <h5 style={{ color: '#fff', marginBottom: '1.5rem' }}>Study Hours per Plan</h5>
            <Line data={lineData} options={chartOptions} />
          </div>

          {/* Bar chart */}
          <div className="card p-4 mb-4" style={{
            background: '#1a1a2e',
            border: '1px solid rgba(106,255,218,0.2)',
            borderRadius: '16px'
          }}>
            <h5 style={{ color: '#fff', marginBottom: '1.5rem' }}>Study Days per Plan</h5>
            <Bar data={barData} options={chartOptions} />
          </div>

          {/* Plans list */}
          <h5 style={{ color: '#fff', marginBottom: '1rem' }}>All Plans</h5>
          <div className="row g-3">
            {plans.map((plan, i) => (
              <div className="col-md-6" key={i}>
                <div className="card p-3" style={{
                  background: '#1a1a2e',
                  border: '1px solid rgba(124,106,255,0.15)',
                  borderRadius: '14px'
                }}>
                  <div className="d-flex justify-content-between">
                    <strong style={{ color: '#fff' }}>{plan.studentName}</strong>
                    <span style={{ color: '#7c6aff', fontSize: '0.8rem' }}>
                      {plan.totalDays} days · {plan.totalHours}h
                    </span>
                  </div>
                  <div style={{ color: '#aaa', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                    {plan.subjects?.map(s => s.name).join(', ')}
                  </div>
                  <div style={{ color: '#555', fontSize: '0.72rem', marginTop: '0.25rem' }}>
                    {new Date(plan.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Progress