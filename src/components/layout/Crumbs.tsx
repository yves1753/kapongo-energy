import { Link } from 'react-router-dom'

export function Crumbs({ items, light = false }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`font-mono text-[11px] uppercase tracking-[0.16em] ${light ? 'text-paper/70' : 'text-ink-soft'}`}>
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.to ? (
              <Link to={item.to} className="hover:text-eng">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
