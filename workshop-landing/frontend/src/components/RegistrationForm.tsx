import { useState, type FormEvent } from 'react'
import type { FormErrors, RegistrationPayload } from '../types'

const API_URL = import.meta.env.VITE_API_URL || '/api/enquiry'

const initialForm: RegistrationPayload = { name: '', email: '', phone: '' }

function validate(form: RegistrationPayload): FormErrors {
  const errors: FormErrors = {}

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name looks too short.'
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  const digitsOnly = form.phone.replace(/\D/g, '')
  if (!form.phone.trim()) {
    errors.phone = 'Please enter a phone number.'
  } else if (digitsOnly.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number.'
  }

  return errors
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function RegistrationForm() {
  const [form, setForm] = useState<RegistrationPayload>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState<string>('')

  function handleChange(field: keyof RegistrationPayload, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('loading')
    setServerMessage('')

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data?.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setServerMessage(data?.message || "You're enrolled! We'll email you the joining link soon.")
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setServerMessage(
        err instanceof Error ? err.message : 'Could not reach the server. Please try again in a moment.',
      )
    }
  }

  return (
    <section id="register" className="bg-circuit">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <p className="module-tag mb-3 text-mint">module: register</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-2">
          Reserve your child's seat
        </h2>
        <p className="text-white/70 mb-8">
          Batches are kept small for live, hands-on attention. Fill this in and our team
          will reach out with payment and joining details.
        </p>

        <form onSubmit={handleSubmit} noValidate className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
              Child's / parent's name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g. Aarav Sharma"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-ink placeholder:text-ink/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-circuit transition ${
                errors.name ? 'border-coral' : 'border-ink/15'
              }`}
            />
            {errors.name && (
              <p id="name-error" className="text-coral text-sm mt-1.5">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-ink placeholder:text-ink/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-circuit transition ${
                errors.email ? 'border-coral' : 'border-ink/15'
              }`}
            />
            {errors.email && (
              <p id="email-error" className="text-coral text-sm mt-1.5">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1.5">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="98765 43210"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-ink placeholder:text-ink/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-circuit transition ${
                errors.phone ? 'border-coral' : 'border-ink/15'
              }`}
            />
            {errors.phone && (
              <p id="phone-error" className="text-coral text-sm mt-1.5">
                {errors.phone}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-spark text-ink font-semibold py-3.5 hover:bg-spark/90 active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? (
              <>
                <span className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              'Enroll Now — ₹2,999'
            )}
          </button>

          {status === 'success' && (
            <p role="status" className="text-mint bg-mint/10 rounded-xl px-4 py-3 text-sm">
              {serverMessage}
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="text-coral bg-coral/10 rounded-xl px-4 py-3 text-sm">
              {serverMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
