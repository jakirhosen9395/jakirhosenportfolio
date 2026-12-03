'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

export default function Carousel({
  children,
  itemCount,
  label,
}: {
  children: React.ReactNode
  itemCount: number
  label: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(itemCount > 1)

  const syncState = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    setCanPrev(track.scrollLeft > 8)
    setCanNext(track.scrollLeft < maxScroll - 8)

    const items = Array.from(track.children) as HTMLElement[]
    if (!items.length) return

    let closestIdx = 0
    let minDiff = Number.POSITIVE_INFINITY
    items.forEach((item, index) => {
      const diff = Math.abs(item.offsetLeft - track.scrollLeft)
      if (diff < minDiff) {
        minDiff = diff
        closestIdx = index
      }
    })
    setActiveIndex(closestIdx)
  }, [])

  useEffect(() => {
    syncState()
    const track = trackRef.current
    if (!track) return

    const onResize = () => syncState()
    track.addEventListener('scroll', syncState, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      track.removeEventListener('scroll', syncState)
      window.removeEventListener('resize', onResize)
    }
  }, [syncState, itemCount])

  const scrollToSlide = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const items = Array.from(track.children) as HTMLElement[]
    const target = items[Math.max(0, Math.min(index, items.length - 1))]
    if (!target) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: target.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  const scrollStep = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.firstElementChild as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 24 : track.clientWidth * 0.85
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={`${label} slides`}>
            {Array.from({ length: itemCount }).map((_, idx) => {
              const active = idx === activeIndex
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    active
                      ? 'w-7 bg-primary'
                      : 'w-2 bg-border hover:bg-electric/60'
                  }`}
                />
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollStep(-1)}
              disabled={!canPrev}
              aria-label={`Previous ${label}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-text-main shadow-2xs transition hover:border-electric hover:text-primary disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStep(1)}
              disabled={!canNext}
              aria-label={`Next ${label}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-text-main shadow-2xs transition hover:border-electric hover:text-primary disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
