import { Link } from 'react-router-dom'

export function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-3 ${tone === 'light' ? 'text-paper' : 'text-navy'}`} aria-label="Kapongo Energy Corporation Limited, home">
      <img src="/brand/kapongo-logo.png" alt="" width={585} height={645} className="h-11 w-auto shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[15px] font-semibold tracking-[0.16em]">KAPONGO</span>
        <span className={`mt-1 block font-mono text-[9px] tracking-[0.18em] ${tone === 'light' ? 'text-paper/70' : 'text-ink-soft'}`}>
          ENERGY CORPORATION
        </span>
      </span>
    </Link>
  )
}
