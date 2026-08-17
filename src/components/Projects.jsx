import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function Projects() {
  const [ref, visible] = useReveal()

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <p className="field-label mb-4">projects</p>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-12">
          Things I've built
        </h2>

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid md:grid-cols-2 gap-6`}>
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-xl border border-ink-border bg-ink-surface p-7 flex flex-col transition-all duration-300 hover:border-amber/35 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="font-display font-semibold text-text text-lg leading-snug">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-text-faint shrink-0 pt-1">
                  {project.period}
                </span>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {project.points.map((point, i) => (
                  <li key={i} className="text-text-muted text-sm leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-[0.55em] h-1 w-1 rounded-full bg-amber" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-violet border border-violet/25 bg-violet/5 rounded px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5 pt-5 border-t border-ink-border">
                <a
                  href={project.github.startsWith('[') ? '#contact' : project.github}
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-amber transition-colors"
                >
                  <Github size={15} />
                  {project.github}
                </a>
                <a
                  href={project.demo.startsWith('[') ? '#contact' : project.demo}
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-amber transition-colors"
                >
                  {project.demo}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
