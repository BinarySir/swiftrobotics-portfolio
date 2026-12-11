import type { ProjectImage } from '../../types'

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  if (images.length === 0) return null
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {images.map((image, index) => (
        <figure key={`${image.src}-${index}`} className="border border-brand-border bg-white shadow-panel">
          <div className="bg-[#eef3f7]" style={{ aspectRatio: image.aspectRatio || (image.displayMode === 'contain' ? '4 / 3' : '4 / 3') }}>
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className={`h-full w-full ${image.displayMode === 'contain' ? 'object-contain p-5' : 'object-cover'}`}
              style={{ objectPosition: image.position || 'center' }}
            />
          </div>
          {image.caption && (
            <figcaption className="border-t border-brand-border bg-white px-4 py-3 text-sm leading-6 text-brand-muted">
              <span className="sr-only">{title}: </span>
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}
