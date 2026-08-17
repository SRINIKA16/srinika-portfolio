import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile, skills, languages } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      {/* ambient gradient, kept subtle and off to one side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[560px] h-[560px] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, #F2B84B 0%, transparent 70%)' }}
      />

      <div className="max-w-content mx-auto px-6 md:px-8 grid md:grid-cols-[1.15fr_0.85fr] gap-14 md:gap-10 items-center">
        <div className="animate-fadeUp">
          <p className="field-label mb-5">student_profile · coimbatore, tamil nadu</p>

          <h1 className="font-display font-semibold text-[2.75rem] leading-[1.05] sm:text-6xl md:text-[3.4rem] text-text tracking-tight">
            Srinika M
          </h1>

          <p className="mt-4 text-lg md:text-xl text-amber font-display">
            {profile.headline}
          </p>

          <p className="mt-6 text-text-muted text-base md:text-lg leading-relaxed max-w-lg">
            Building AI-driven and full-stack web projects while completing a B.Tech in
            Artificial Intelligence and Data Science — currently a Python Developer
            Intern at Infosys Springboard.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-amber text-ink font-medium text-sm px-5 py-3 rounded-md hover:bg-amber-dim transition-colors"
            >
              View Projects
              <ArrowDown size={16} />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 border border-ink-border text-text font-medium text-sm px-5 py-3 rounded-md hover:border-amber/60 transition-colors"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-text-muted font-medium text-sm px-2 py-3 hover:text-amber transition-colors"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </div>

        {/* Signature element: a compact "profile record" styled like a config/dataset card,
            echoing the subject's own domain (AI & Data Science) rather than a decorative graphic. */}
        <div className="animate-fadeUp [animation-delay:120ms]">
          <div className="rounded-xl border border-ink-border bg-ink-surface shadow-[0_0_0_1px_rgba(255,255,255,0.02)] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-border bg-ink-raised/60">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e35b4f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#4fae62]" />
              <span className="ml-2 font-mono text-xs text-text-faint">profile.json</span>
            </div>
            <dl className="font-mono text-[13px] leading-relaxed px-5 py-5 space-y-2.5">
              <Row k="name" v={`"${profile.name}"`} />
              <Row k="role" v={`"${profile.headline}"`} />
              <Row k="focus" v='"AI · NLP · Web Development"' />
              <Row k="stack" v={`[${skills.technical.map((s) => `"${s}"`).join(', ')}]`} />
              <Row k="languages" v={`[${languages.map((l) => `"${l}"`).join(', ')}]`} />
              <Row k="status" v='"open_to_internships"' last blink />
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({ k, v, last = false, blink = false }) {
  return (
    <div className="flex gap-2">
      <dt className="text-violet shrink-0">{k}:</dt>
      <dd className="text-text-muted break-all">
        {v}
        {!last && <span className="text-text-faint">,</span>}
        {blink && <span className="inline-block w-2 h-3.5 bg-amber ml-1 align-middle animate-blink" />}
      </dd>
    </div>
  )
}
