import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { company } from '@/lib/site'

export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const finished = useRef(false)

  useEffect(() => {
    const finish = () => {
      if (finished.current) return
      finished.current = true
      sessionStorage.setItem('kapongo-intro', '1')
      root.current?.classList.add('opacity-0')
      window.setTimeout(onDone, 420)
    }
    let timeline: gsap.core.Timeline | null = null
    try {
      timeline = gsap.timeline()
      timeline
        .fromTo('.intro-mark', { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 0.15)
        .fromTo('.intro-line', { yPercent: 110 }, { yPercent: 0, duration: 0.45, stagger: 0.06 }, 0.75)
        .fromTo('.intro-slogan', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.2)
    } catch {
      timeline = null
    }
    const timer = window.setTimeout(finish, 1900)
    return () => {
      timeline?.kill()
      window.clearTimeout(timer)
    }
  }, [onDone])

  return (
    <div ref={root} className="no-print fixed inset-0 z-[70] bg-navy text-paper transition-opacity duration-500" role="dialog" aria-label="Kapongo Energy introduction">
      <div className="intro-grid absolute inset-0" />
      <button
        type="button"
        className="absolute right-5 top-5 z-10 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
        onClick={() => {
          sessionStorage.setItem('kapongo-intro', '1')
          onDone()
        }}
      >
        Skip
      </button>
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <img src="/brand/kapongo-logo.png" alt="" width={585} height={645} className="intro-mark mb-8 h-24 w-auto opacity-0" />
        <p className="overflow-hidden font-display text-2xl tracking-[0.14em] sm:text-4xl">
          <span className="intro-line block">KAPONGO ENERGY</span>
        </p>
        <p className="overflow-hidden font-display text-2xl tracking-[0.14em] sm:text-4xl">
          <span className="intro-line block">CORPORATION LIMITED</span>
        </p>
        <p className="intro-slogan mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-volt">{company.slogan}</p>
      </div>
    </div>
  )
}
