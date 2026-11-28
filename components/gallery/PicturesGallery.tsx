'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { galleryCategories, galleryItems, type GalleryCategory } from '../../lib/gallery-data'

type Filter = 'All' | GalleryCategory

const filters: Filter[] = ['All', ...galleryCategories]

const chipBase = 'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em]'
const chipActive = `${chipBase} border-[var(--color-gold-primary)] bg-[var(--color-gold-primary)] text-[var(--color-near-black)]`
const chipIdle = `${chipBase} border-[var(--color-cream-border)] bg-[var(--color-white)] text-[var(--color-burgundy)]`

export function PicturesGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const filteredItems = useMemo(
    () => (activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter)),
    [activeFilter],
  )

  const selectedIndex = filteredItems.findIndex((item) => item.id === selectedId)
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null

  // Open/close the native <dialog> to match state (gives Esc, focus trap and inert background for free).
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedItem && !dialog.open) dialog.showModal()
    if (!selectedItem && dialog.open) dialog.close()
  }, [selectedItem])

  const showRelative = (step: number) => {
    if (selectedIndex < 0) return
    const nextIndex = (selectedIndex + step + filteredItems.length) % filteredItems.length
    setSelectedId(filteredItems[nextIndex].id)
  }

  const countFor = (filter: Filter) =>
    filter === 'All' ? galleryItems.length : galleryItems.filter((item) => item.category === filter).length

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter pictures by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={activeFilter === filter ? chipActive : chipIdle}
          >
            {filter} ({countFor(filter)})
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <li key={item.id}>
            <Card className="overflow-hidden">
              <button type="button" onClick={() => setSelectedId(item.id)} className="block w-full text-left">
                <span className="sr-only">Enlarge photo: </span>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-gold-dark)]">{item.category}</p>
                  <h2 className="mt-2 text-xl text-[var(--color-near-black)]">{item.title}</h2>
                </div>
              </button>
            </Card>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={selectedItem?.title ?? 'Picture viewer'}
        onClose={() => setSelectedId(null)}
        onClick={(event) => {
          // Clicking the backdrop (the dialog element itself, not its content) closes it.
          if (event.target === event.currentTarget) setSelectedId(null)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') showRelative(1)
          if (event.key === 'ArrowLeft') showRelative(-1)
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-[1.25rem] border border-[var(--color-gold-primary)] bg-[var(--color-white)] p-4 shadow-2xl backdrop:bg-[rgba(20,10,11,0.8)]"
      >
        {selectedItem ? (
          <>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[0.8rem] bg-[var(--color-near-black)]">
              <Image
                key={selectedItem.id}
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 940px) 100vw, 900px"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold-dark)]">
                  {selectedItem.category} · {selectedIndex + 1} / {filteredItems.length}
                </p>
                <p className="mt-2 text-2xl text-[var(--color-near-black)]">{selectedItem.title}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {filteredItems.length > 1 ? (
                  <>
                    <button type="button" onClick={() => showRelative(-1)} className={chipIdle} aria-label="Previous picture">
                      ← Prev
                    </button>
                    <button type="button" onClick={() => showRelative(1)} className={chipIdle} aria-label="Next picture">
                      Next →
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-full bg-[var(--color-burgundy)] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--color-white)]"
                >
                  Close
                </button>
                <Button href="/contact" variant="ghost">Get a quote</Button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  )
}
