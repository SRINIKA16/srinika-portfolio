import { Briefcase, Check } from 'lucide-react'
import { internship } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Internship() {
  const [ref, visible] = useReveal()

  return (
    <section id="internship" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <p className="field-label mb-4">internship</p>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-12">
          Hands-on experience
        </h2>

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} rounded-xl border border-ink-border bg-ink-surface p-7 md:p-9`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div className="flex items-start gap-4">
              <span className="shrink-0 h-11 w-11 rounded-lg bg-amber/10 border border-amber/25 flex items-center justify-center">
                <Briefcase className="text-amber" size={20} />
              </span>
              <div>
                <h3 className="font-display font-semibold text-text text-lg md:text-xl">
                  {internship.role}
                </h3>
                <p className="text-text-muted text-sm mt-1">
                  {internship.organization} · {internship.type}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-text-faint sm:pt-1 pl-[60px] sm:pl-0">
              {internship.period}
            </span>
          </div>

          <ul className="space-y-3 sm:pl-[60px]">
            {internship.points.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-text-muted text-sm md:text-base leading-relaxed">
                <Check size={16} className="text-amber shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
