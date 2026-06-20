For this assignment, I built a fully responsive AI & Robotics Summer Workshop landing
page using React, TypeScript and Tailwind CSS, styled in the spirit of Kidrove's clean,
kid-friendly aesthetic but with an original robotics/circuit-board visual identity. The
page includes a hero section, a workshop-details grid, six learning outcomes, an FAQ
accordion, and a registration form with client-side validation and loading/success/error
states.

On the backend, I built an Express.js API with a POST /api/enquiry endpoint that
validates incoming data and returns structured success or error responses; it optionally
persists submissions to MongoDB via Mongoose, falling back to in-memory storage when no
database is configured, so the flow always works end-to-end.

Given more time, I would add automated tests for the form and API, a proper admin
dashboard to view registrations, email confirmations on successful enrollment, and
accessibility/performance audits across more devices.

(~146 words — trim or expand slightly to taste before submitting.)
