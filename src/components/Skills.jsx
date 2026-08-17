import { Code2, Users, Languages as LanguagesIcon } from 'lucide-react'
import { skills, languages } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Skills() {
  const [ref, visible] = useReveal()

  const groups = [
    { title: 'Technical Skills', icon: Code2, items: skills.technical },
    { title: 'Soft Skills', icon: Users, items: skills.soft },
    { title: 'Languages', icon: LanguagesIcon, items: languages },
  ]

  return (
    <section id="skills" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <p className="field-label mb-4">skills</p>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-12">
          What I bring to the table
        </h2>

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid sm:grid-cols-3 gap-5`}>
          {groups.map(({ title, icon: Icon, items }) => (
            <div
              key={title}
              className="rounded-lg border border-ink-border bg-ink-surface p-6 hover:border-amber/30 transition-colors"
            >
              <Icon className="text-amber mb-4" size={20} />
              <h3 className="font-display font-semibold text-text text-base mb-4">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs text-text-muted border border-ink-border rounded px-2.5 py-1 bg-ink-raised/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
