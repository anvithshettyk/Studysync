const express = require('express')
const router = express.Router()
const Plan = require('./Plan')

// GET all plans
router.get('/', async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 })
    res.json(plans)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST generate and save plan
router.post('/', async (req, res) => {
  const { name, dailyHours, startDate, subjects } = req.body
  try {
    const sorted = [...subjects].sort((a, b) =>
      new Date(a.examDate) - new Date(b.examDate)
    )
    const days = []
    let current = new Date(startDate)
    const lastExam = new Date(sorted[sorted.length - 1].examDate)
    let totalHours = 0

    while (current <= lastExam) {
      const sessions = []
      let timeStart = 9
      sorted.forEach(subject => {
        const examDate = new Date(subject.examDate)
        if (current <= examDate) {
          const duration = Math.floor(dailyHours / sorted.length) || 1
          const startTime = `${String(timeStart).padStart(2, '0')}:00`
          const endTime = `${String(timeStart + duration).padStart(2, '0')}:00`
          sessions.push({
            startTime,
            endTime,
            subject: subject.name,
            topic: `Study and practice ${subject.name}`,
            type: 'Learn'
          })
          timeStart += duration + 0.25
          totalHours += duration
        }
      })
      if (sessions.length > 0) {
        days.push({
          date: current.toISOString().split('T')[0],
          dayName: current.toLocaleDateString('en-US', { weekday: 'long' }),
          totalHours: dailyHours,
          sessions
        })
      }
      current.setDate(current.getDate() + 1)
    }

    const newPlan = new Plan({
      studentName: name,
      dailyHours,
      startDate,
      subjects,
      totalDays: days.length,
      totalHours
    })
    await newPlan.save()

    res.json({
      studentName: name,
      totalDays: days.length,
      totalHours,
      subjectCount: subjects.length,
      tip: 'Take short breaks every 45 minutes to stay focused!',
      days
    })
  } catch (error) {
    res.status(500).json({ message: 'Error generating plan' })
  }
})

module.exports = router