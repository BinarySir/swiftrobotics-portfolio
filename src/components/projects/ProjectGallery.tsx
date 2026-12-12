import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { ProjectImage } from '../../types'

function isPortrait(image: ProjectImage) {
  if (!image.aspectRatio) return false
  const [width, height] = image.aspectRatio.split('/').map((part) => Number(part.trim()))
  if (!width || !height) return false
  return height > width
}

function imageRatio(image: ProjectImage) {
  return image.aspectRatio || (isPortrait(image) ? '9 / 16' : '4 / 3')
}

type GalleryFigureProps = {
  image: ProjectImage
  index: number
  total: number
  title: string
  onOpen: (index: number) => void
}

function GalleryFigure({ image, index, total, title, onOpen }: GalleryFigureProps) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="flex flex-col">
      <div className="group relative overflow-hidden border border-brand-border bg-[#eef3f7] shadow-panel transition-shadow duration-200 hover:shadow-lift">
        <div className="w-full" style={{ aspectRatio: imageRatio(image) }}>
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-muted">Image unavailable</p>
              <p className="max-w-xs text-xs leading-5 text-brand-muted">This project image could not be loaded.</p>
            </div>
          ) : (
            <img
              src={image.src}
              alt={image.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setFailed(true)}
              className={`h-full w-full ${image.displayMode === 'cover' ? 'object-cover' : 'object-contain p-3 sm:p-5'}`}
              style={{ objectPosition: image.position || 'center' }}
            />
          )}
        </div>
        <button
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`View image ${index + 1} of ${total}${image.alt ? `: ${image.alt}` : ''} larger`}
          className="absolute inset-0 z-10 flex cursor-zoom-in items-start justify-end p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-cyanBright"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 border border-white/25 bg-brand-dark/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          >
            <Maximize2 size={12} />
            View
          </span>
        </button>
      </div>
      {image.caption && (
        <figcaption className="mt-2 text-sm leading-6 text-brand-muted">
          <span className="sr-only">{title}: </span>
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}

function LightboxImage({ image }: { image: ProjectImage }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex min-h-[40vh] w-full max-w-xl flex-col items-center justify-center gap-2 border border-white/10 bg-white/5 px-6 py-12 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">Image unavailable</p>
        <p className="text-sm leading-6 text-white/50">This project image could not be loaded.</p>
      </div>
    )
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      onError={() => setFailed(true)}
      className="max-h-[70vh] w-auto max-w-full object-contain"
    />
  )
}

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const validImages = useMemo(() => images.filter((image) => Boolean(image?.src)), [images])
  const total = validImages.length
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const currentImage = activeIndex === null ? undefined : validImages[activeIndex]
  const isOpen = Boolean(currentImage)

  const openAt = useCallback((index: number) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setActiveIndex(index)
  }, [])

  const close = useCallback(() => setActiveIndex(null), [])

  const goTo = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null || total === 0) return current
        return (current + delta + total) % total
      })
    },
    [total],
  )

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus()
    } else if (triggerRef.current) {
      triggerRef.current.focus()
      triggerRef.current = null
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(-1)
        return
      }
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])')
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [close, goTo, isOpen])

  if (total === 0) {
    return (
      <div className="border border-dashed border-brand-border bg-white px-6 py-10 text-center">
        <p className="text-sm font-semibold text-brand-text">Project images coming soon</p>
        <p className="mt-2 text-sm leading-6 text-brand-muted">Visual assets for this project have not been added yet.</p>
      </div>
    )
  }

  const featuredLayout = total >= 3 && !isPortrait(validImages[0])
  const uniformGridClass =
    total === 2
      ? 'sm:grid-cols-2'
      : total === 3
        ? 'sm:grid-cols-3'
        : total === 4
          ? 'sm:grid-cols-2'
          : 'sm:grid-cols-2 lg:grid-cols-3'
  const activePosition = activeIndex === null ? 1 : activeIndex + 1

  return (
    <>
      {total === 1 && (
        <div className={isPortrait(validImages[0]) ? 'mx-auto w-full max-w-sm' : ''}>
          <GalleryFigure image={validImages[0]} index={0} total={total} title={title} onOpen={openAt} />
        </div>
      )}

      {total > 1 && !featuredLayout && (
        <div className={`grid gap-4 ${uniformGridClass}`}>
          {validImages.map((image, index) => (
            <GalleryFigure
              key={`${image.src}-${index}`}
              image={image}
              index={index}
              total={total}
              title={title}
              onOpen={openAt}
            />
          ))}
        </div>
      )}

      {total > 1 && featuredLayout && (
        <div className="space-y-4">
          <GalleryFigure image={validImages[0]} index={0} total={total} title={title} onOpen={openAt} />
          <div className="grid gap-4 sm:grid-cols-2">
            {validImages.slice(1).map((image, offset) => (
              <GalleryFigure
                key={`${image.src}-${offset + 1}`}
                image={image}
                index={offset + 1}
                total={total}
                title={title}
                onOpen={openAt}
              />
            ))}
          </div>
        </div>
      )}

      {isOpen &&
        currentImage &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex flex-col bg-brand-dark/95 p-4 sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close()
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${title} image gallery`}
              className="relative mx-auto flex h-full w-full max-w-6xl flex-col"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold tabular-nums text-white" aria-live="polite">
                  {total > 1 ? (
                    <>
                      {activePosition}
                      <span className="text-white/50"> / {total}</span>
                    </>
                  ) : (
                    <span className="text-white/60">Project image</span>
                  )}
                </p>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  aria-label="Close image viewer"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyanBright"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center">
                {total > 1 && (
                  <button
                    type="button"
                    onClick={() => goTo(-1)}
                    aria-label="Previous image"
                    className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-brand-dark/70 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyanBright sm:-left-2"
                  >
                    <ChevronLeft size={24} aria-hidden="true" />
                  </button>
                )}

                <figure className="flex min-h-0 max-h-full max-w-full flex-col items-center">
                  <LightboxImage key={currentImage.src} image={currentImage} />
                  {currentImage.caption && (
                    <figcaption className="mt-4 max-w-2xl text-center text-sm leading-6 text-white/70">
                      {currentImage.caption}
                    </figcaption>
                  )}
                </figure>

                {total > 1 && (
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    aria-label="Next image"
                    className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-brand-dark/70 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyanBright sm:-right-2"
                  >
                    <ChevronRight size={24} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
