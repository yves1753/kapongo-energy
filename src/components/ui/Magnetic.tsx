import { useRef, type ReactNode } from 'react'

export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  function move(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current
    if (!node || window.matchMedia('(pointer: coarse)').matches) return
    const rect = node.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    node.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`
  }

  function leave() {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <div ref={ref} className={`inline-block transition-transform duration-200 ${className}`} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  )
}
