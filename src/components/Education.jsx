import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Education() {
  const [ref, visible] = useReveal()

  return (
    <section id="education" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <p className="field-label mb-4">education</p>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-12">
          Academic background
        </h2>

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} relative`}>
          {/* timeline spine — years genuinely run in sequence, so a vertical line + dates carries real information */}
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-ink-border hidden sm:block" />

          <ul className="space-y-8">
            {education.map((edu, i) => (
              <li key={i} className="relative sm:pl-10">
                <span className="hidden sm:flex absolute left-0 top-1.5 h-[19px] w-[19px] rounded-full bg-ink-surface border border-amber/50 items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-amber" />
                </span>

                <div className="rounded-lg border border-ink-border bg-ink-surface p-6 hover:border-amber/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="text-amber shrink-0 mt-1" size={18} />
                      <div>
                        <h3 className="font-display font-semibold text-text text-base md:text-lg">
                          {edu.credential}
                        </h3>
                        <p className="text-text-muted text-sm mt-1">{edu.institution}</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col sm:items-end items-center gap-3 sm:gap-1 shrink-0 pl-8 sm:pl-0">
                      <span className="font-mono text-xs text-text-faint">{edu.period}</span>
                      <span className="font-mono text-sm text-amber font-medium">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
