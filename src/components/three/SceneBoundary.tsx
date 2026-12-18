import { Component, type ReactNode } from 'react'
import { Picture } from '@/components/ui/Photo'
import type { PhotoId } from '@/data/photos'

type Props = { children: ReactNode; fallback: ReactNode }
type State = { failed: boolean; message: string }

export class SceneBoundary extends Component<Props, State> {
  state: State = { failed: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return { failed: true, message: error?.message ?? 'Unknown scene error' }
  }

  render() {
    if (this.state.failed) {
      return (
        <div data-scene-error={this.state.message}>
          {this.props.fallback}
        </div>
      )
    }
    return this.props.children
  }
}

export function PhotoFallback({ id, label }: { id: PhotoId; label: string }) {
  return (
    <div className="absolute inset-0">
      <Picture id={id} className="h-full w-full object-cover" />
      <p className="absolute bottom-4 left-4 max-w-sm bg-ink/80 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
        {label}
      </p>
    </div>
  )
}
