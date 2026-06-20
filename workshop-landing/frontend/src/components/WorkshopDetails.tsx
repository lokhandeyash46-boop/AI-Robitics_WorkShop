import type { DetailItem } from '../types'

const details: DetailItem[] = [
  { label: 'Age Group', value: '8 – 14 Years', icon: 'age' },
  { label: 'Duration', value: '4 Weeks', icon: 'duration' },
  { label: 'Mode', value: 'Online (Live)', icon: 'mode' },
  { label: 'Fee', value: '₹2,999', icon: 'fee' },
  { label: 'Start Date', value: '15 July 2026', icon: 'date' },
]

function Icon({ name }: { name: DetailItem['icon'] }) {
  const common = 'w-6 h-6'
  switch (name) {
    case 'age':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common}>
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'duration':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'mode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common}>
          <rect x="3" y="5" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'fee':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common}>
          <path d="M7 7h10M7 11h10M9 15c0 1.7 1.5 2 3 2s3-.5 3-2-1.5-2-3-2-3-.3-3-2 1.5-2 3-2 3 .3 3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'date':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common}>
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 9h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
  }
}

export default function WorkshopDetails() {
  return (
    <section id="details" className="bg-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <p className="module-tag mb-3">module: workshop details</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-2">
          What you're signing up for
        </h2>
        <p className="text-ink/60 max-w-2xl mb-10">
          Everything is run live online in small batches, so every child gets real time
          with an instructor — not just a recorded video.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {details.map((d) => (
            <div
              key={d.label}
              className="rounded-2xl bg-white border border-ink/5 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
            >
              <div className="w-11 h-11 rounded-xl bg-circuit-light text-circuit flex items-center justify-center mb-4">
                <Icon name={d.icon} />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink/40 mb-1">
                {d.label}
              </p>
              <p className="font-display text-lg font-semibold text-ink">{d.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
