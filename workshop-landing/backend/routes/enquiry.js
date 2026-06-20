const express = require('express')
const router = express.Router()
const Enquiry = require('../models/Enquiry')

// Falls back to an in-memory list when MongoDB isn't configured/connected,
// so the endpoint still works end-to-end for demos and local testing.
const inMemoryEnquiries = []

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateBody({ name, email, phone }) {
  const errors = {}

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'A valid email is required.'
  }

  const digitsOnly = typeof phone === 'string' ? phone.replace(/\D/g, '') : ''
  if (!phone || digitsOnly.length < 10) {
    errors.phone = 'A valid 10-digit phone number is required.'
  }

  return errors
}

// POST /api/enquiry
router.post('/', async (req, res) => {
  try {
    const { name, email, phone } = req.body || {}
    const errors = validateBody({ name, email, phone })

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please fix the highlighted fields and try again.',
        errors,
      })
    }

    const record = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      workshop: 'AI & Robotics Summer Workshop',
    }

    if (req.app.locals.dbConnected) {
      const saved = await Enquiry.create(record)
      return res.status(201).json({
        success: true,
        message: "You're enrolled! We'll email you the joining link soon.",
        id: saved._id,
      })
    }

    // No database configured — keep the request working anyway.
    inMemoryEnquiries.push({ ...record, createdAt: new Date().toISOString() })
    return res.status(201).json({
      success: true,
      message: "You're enrolled! We'll email you the joining link soon.",
    })
  } catch (err) {
    console.error('POST /api/enquiry failed:', err.message)
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again shortly.',
    })
  }
})

// GET /api/enquiry — handy while testing locally without a database.
router.get('/', (req, res) => {
  if (req.app.locals.dbConnected) {
    return res.json({ success: true, source: 'mongodb', note: 'Query Enquiry model directly to list records.' })
  }
  return res.json({ success: true, source: 'memory', count: inMemoryEnquiries.length, records: inMemoryEnquiries })
})

module.exports = router
