const outcomes: string[] = [
  'Build and program a working robot using block-based code, with a guided step up to Python.',
  'Understand core AI ideas — pattern recognition, decision trees and basic machine learning — through hands-on demos, not slides.',
  'Use real sensors (ultrasonic, light and sound) so the robot can actually sense and react to its surroundings.',
  'Develop logical thinking and debugging skills by solving weekly build challenges.',
  'Ship a final capstone project: a robot that solves a small, real-world problem the child picks themselves.',
  'Practice presenting and explaining technical work to an audience during the week-4 demo day.',
]

export default function LearningOutcomes() {
  return (
    <section className="bg-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <p className="module-tag mb-3">module: learning outcomes</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-10">
          By week 4, your child will be able to
        </h2>

        <div className="grid sm:grid-cols-2 gap-5">
          {outcomes.map((point, i) => (
            <div key={i} className="flex gap-4 rounded-2xl bg-white/[0.04] border border-white/10 p-5">
              <span className="shrink-0 w-8 h-8 rounded-full bg-mint/15 text-mint font-mono text-sm flex items-center justify-center">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-white/75 text-[15px] leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
