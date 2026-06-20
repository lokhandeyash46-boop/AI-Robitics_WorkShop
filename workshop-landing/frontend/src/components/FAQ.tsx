import { useState } from 'react'
import type { FAQItem } from '../types'

const faqs: FAQItem[] = [
  {
    question: 'Does my child need any prior coding experience?',
    answer:
      'No. We start from the absolute basics with visual, block-based coding in week 1 and build up to simple Python by week 4. Most of our students join with zero coding background.',
  },
  {
    question: 'What do we need at home for the live sessions?',
    answer:
      'A laptop or desktop with a stable internet connection, a webcam and speakers. A starter robotics kit list (with budget-friendly options) is shared after enrollment — no kit is required for the first session.',
  },
  {
    question: 'Will my child get a certificate?',
    answer:
      'Yes. Every student who completes the 4 weeks and demo day receives a certificate of completion along with a recording of their final capstone project.',
  },
  {
    question: 'What happens if we miss a live class?',
    answer:
      'Every session is recorded and shared within 24 hours, so your child can catch up before the next class. Our mentors are also available for a quick doubt-clearing slot.',
  },
  {
    question: 'Is there a refund policy?',
    answer:
      'Yes — if you are not satisfied after the first live session, you can request a full refund within 48 hours of that session, no questions asked.',
  },
]

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`w-5 h-5 text-circuit transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-paper">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <p className="module-tag mb-3">module: faq</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-10">
          Questions parents usually ask
        </h2>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={i} className="rounded-2xl bg-white border border-ink/5 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-circuit"
                >
                  <span className="font-medium text-ink">{item.question}</span>
                  <ChevronIcon open={open} />
                </button>
                {open && (
                  <p className="px-5 pb-5 text-ink/65 text-[15px] leading-relaxed">{item.answer}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
