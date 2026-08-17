import { useState } from 'react'
import { Mail, Phone, Github, Linkedin, MapPin, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'

const contactItems = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
  { icon: Github, label: profile.githubHandle, href: profile.github },
  { icon: Linkedin, label: profile.linkedinHandle, href: profile.linkedin },
  { icon: MapPin, label: profile.location, href: null },
]

export default function Contact() {
  const [ref, visible] = useReveal()
  const [submitted, setSubmitted] = useState(false)

  // Frontend-only: no backend is configured. Wire this up to an email
  // service (e.g. Formspree, EmailJS) or your own API before going live.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-ink-border">
      <div className="max-w-content mx-auto px-6 md:px-8">
        <p className="field-label mb-4">contact</p>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-text mb-12">
          Let's talk
        </h2>

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid md:grid-cols-[0.85fr_1.15fr] gap-6`}>
          <ul className="space-y-4">
            {contactItems.map(({ icon: Icon, label, href }) => {
              const content = (
                <span className="flex items-center gap-3 rounded-lg border border-ink-border bg-ink-surface px-5 py-4 text-sm text-text-muted hover:border-amber/30 hover:text-text transition-colors">
                  <Icon size={17} className="text-amber shrink-0" />
                  <span className="break-all">{label}</span>
                </span>
              )
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              )
            })}
          </ul>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-ink-border bg-ink-surface p-6 md:p-8 space-y-5"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <p className="font-display text-text text-lg mb-2">Message ready.</p>
                <p className="text-text-muted text-sm max-w-xs">
                  This form isn't connected to a backend yet — connect it to an email
                  service so messages reach {profile.email} directly.
                </p>
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="name" className="field-label block mb-2">
                    name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full bg-ink-raised border border-ink-border rounded-md px-4 py-3 text-sm text-text placeholder:text-text-faint focus:border-amber/50 outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label block mb-2">
                    email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full bg-ink-raised border border-ink-border rounded-md px-4 py-3 text-sm text-text placeholder:text-text-faint focus:border-amber/50 outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="field-label block mb-2">
                    message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-ink-raised border border-ink-border rounded-md px-4 py-3 text-sm text-text placeholder:text-text-faint focus:border-amber/50 outline-none transition-colors resize-none"
                    placeholder="What would you like to say?"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-amber text-ink font-medium text-sm px-5 py-3 rounded-md hover:bg-amber-dim transition-colors"
                >
                  Send Message
                  <Send size={15} />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
