import { photos, type PhotoId } from '@/data/photos'

type PictureProps = {
  id: PhotoId
  className?: string
  priority?: boolean
  sizes?: string
  hd?: boolean
}

function largest(srcSet: string) {
  const candidate = srcSet.split(',').map((part) => part.trim()).at(-1) ?? ''
  return candidate.split(' ')[0]
}

export function Picture({ id, className, priority = false, sizes = '(max-width: 800px) 100vw, 3000px', hd = false }: PictureProps) {
  const photo = photos[id]
  const avif = hd ? `${largest(photo.srcSet.avif)} ${photo.width}w` : photo.srcSet.avif
  const webp = hd ? `${largest(photo.srcSet.webp)} ${photo.width}w` : photo.srcSet.webp
  const jpg = hd ? `${largest(photo.srcSet.jpg)} ${photo.width}w` : photo.srcSet.jpg

  return (
    <picture className="absolute inset-0 block">
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={hd ? largest(photo.srcSet.jpg) : photo.jpg}
        srcSet={jpg}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className ?? 'h-full w-full object-cover'}
      />
    </picture>
  )
}

export function Figure({
  id,
  caption,
  className = '',
  frame = 'aspect-[3/4]',
  priority = false,
}: {
  id: PhotoId
  caption: string
  className?: string
  frame?: string
  priority?: boolean
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-navy/5 ${frame}`}>
        <Picture id={id} priority={priority} />
      </div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">{caption}</figcaption>
    </figure>
  )
}
