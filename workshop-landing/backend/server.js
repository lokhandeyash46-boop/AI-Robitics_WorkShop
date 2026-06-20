require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const enquiryRoutes = require('./routes/enquiry')

const app = express()
const PORT = process.env.PORT || 5000
const CORS_ORIGIN = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
  : '*'

app.use(cors({ origin: CORS_ORIGIN }))
app.use(express.json())

// Tracks whether MongoDB is actually connected, so routes can fall back
// to in-memory storage when MONGODB_URI is not set (DB is optional).
app.locals.dbConnected = false

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', dbConnected: app.locals.dbConnected })
})

app.use('/api/enquiry', enquiryRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI)
      app.locals.dbConnected = true
      console.log('Connected to MongoDB')
    } catch (err) {
      console.warn('Could not connect to MongoDB, falling back to in-memory storage:', err.message)
    }
  } else {
    console.log('MONGODB_URI not set — running with in-memory storage.')
  }

  app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`)
  })
}

start()
