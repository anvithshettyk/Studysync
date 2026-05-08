import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Planner from './pages/Planner'
import Schedule from './pages/Schedule'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Progress from './pages/Progress'
import Settings from './pages/Settings'
import Pomodoro from './pages/Pomodoro'
import Streak from './pages/Streak'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/pomodoro" element={<Pomodoro />} />
        <Route path="/streak" element={<Streak />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App