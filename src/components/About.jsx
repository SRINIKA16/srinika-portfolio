import { about } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl`}>
          <p className="field-label mb-4">about</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-6">
            A student who builds, not just studies.
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-[1.8]">{about}</p>
        </div>
      </div>
    </section>
  )
}
