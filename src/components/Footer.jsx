import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-ink-border py-8">
      <div className="max-w-content mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-text-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs text-text-faint">
          Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
