"use client"

import Image from 'next/image'
import { useEffect, useState, useRef } from 'react'

type Item = {
  _id: string
  title?: string
  description?: string
  location?: string
  photoUrl?: string
}

export default function GalleryViewer({ items }: { items: Item[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') setSelectedIndex((i) => Math.min(items.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setSelectedIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [items.length])

  const selectedItem = items[selectedIndex]

  return (
    <div className="space-y-4">
      {/* Large single image display */}
      {selectedItem && (
        /* ✅ FIXED: Adjusted container to soft light colors and border */
        <div className="rounded-2xl bg-white/80 backdrop-blur-md overflow-hidden shadow-lg shadow-stone-200/50">
          {/* ✅ FIXED: Changed backdrop from heavy black to a clean light grey/stone backing */}
          <div 
            className="bg-stone-100 flex items-center justify-center" 
            style={{ position: 'relative', height: '650px', width: '100%' }}
          >
            {selectedItem.photoUrl ? (
              <Image 
                src={selectedItem.photoUrl} 
                alt={selectedItem.title || 'Gallery image'} 
                fill 
                className="object-contain"
                style={{ objectFit: 'contain' }}
                priority
              />
            ) : (
              /* ✅ FIXED: Text color adjusted for light mode */
              <div className="text-stone-400">No image available</div>
            )}
          </div>
          
          <div className="p-6 space-y-3">
            <div>
              {/* ✅ FIXED: text-white -> text-stone-900 */}
              <h3 className="text-xl font-semibold text-stone-900 mb-1">{selectedItem.title || 'Untitled'}</h3>
              {selectedItem.location && (
                /* ✅ FIXED: text-cyan-300 -> text-cyan-700 */
                <p className="text-xs text-cyan-700 uppercase tracking-[0.25em] font-medium">{selectedItem.location}</p>
              )}
            </div>
            
            {selectedItem.description && (
              /* ✅ FIXED: text-slate-300 -> text-stone-600 */
              <p className="text-stone-600 text-sm leading-relaxed">{selectedItem.description}</p>
            )}
            
            {/* Navigation */}
            {/* ✅ FIXED: border-white/10 -> border-stone-200 */}
            <div className="flex items-center justify-between pt-3 border-t border-stone-200">
              {/* ✅ FIXED: text-slate-400 -> text-stone-500 */}
              <div className="text-sm text-stone-500">
                {selectedIndex + 1} of {items.length}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                  disabled={selectedIndex === 0}
                  /* ✅ FIXED: Swapped dark-mode button colors for clean stone/amber buttons matching SiteShell */
                  className="rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-1.5 text-stone-700 transition text-sm font-medium"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => setSelectedIndex((i) => Math.min(items.length - 1, i + 1))}
                  disabled={selectedIndex === items.length - 1}
                  className="rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-1.5 text-stone-700 transition text-sm font-medium"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Horizontal scroll thumbnails */}
      <div className="-mx-4 overflow-x-auto pb-3">
        <div ref={scrollerRef} className="flex gap-3 px-4 snap-x snap-mandatory">
          {items.map((item, idx) => (
            <button
              key={item._id}
              onClick={() => setSelectedIndex(idx)}
              /* ✅ FIXED: Updated selected ring behavior to complement your light layout theme */
              className={`flex-none snap-start rounded-lg overflow-hidden focus:outline-none transition-all ${
                selectedIndex === idx 
                  ? 'ring-2 ring-cyan-600 ring-offset-2 ring-offset-white' 
                  : 'opacity-50 hover:opacity-100'
              }`}
              style={{ minWidth: '100px' }}
              aria-label={`Select ${item.title}`}
              aria-pressed={selectedIndex === idx}
            >
              {item.photoUrl ? (
                <div className="relative" style={{ position: 'relative', height: '70px' }}>
                  <Image src={item.photoUrl} alt={item.title || 'Thumbnail'} fill className="object-cover" />
                </div>
              ) : (
                /* ✅ FIXED: Thumbnail placeholder adjusted to light stone gray */
                <div className="h-[70px] w-[100px] bg-stone-200" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}