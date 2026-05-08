const dotenv = require('dotenv')
dotenv.config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const planRoute = require('./models/plan')
const authRoute = require('./routes/auth')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/plan', planRoute)
app.use('/api/auth', authRoute)

app.get('/', (req, res) => {
  res.json({ message: 'StudySync API is running!' })
})

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected!')
    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port 5000')
    })
  })
  .catch((err) => {
    console.log('Error:', err.message)
  })