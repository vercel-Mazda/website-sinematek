import Image from 'next/image'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'
import GalleryViewer from '@/components/gallery-viewer'

const GALLERY_QUERY = `*[_type == "gallery"]{_id, title, photo, description, location} | order(_createdAt desc)`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function GalleryPage() {
  const items = await client.fetch<any[]>(GALLERY_QUERY, {}, { next: { revalidate: 0 } })

  const itemsWithUrls = items.map((item) => ({
    _id: item._id,
    title: item.title,
    description: item.description,
    location: item.location,
    photoUrl: item.photo ? urlFor(item.photo).width(1600).url() : undefined,
  }))

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          {/* ✅ FIXED: Changed text color from text-cyan-200 to a rich text-cyan-700 */}
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-700 font-medium">Galeri</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Galeri</h1>
          <p className="text-lg text-stone-600">Jelajahi koleksi yang diarsipkan di dalam ruang lingkup Sinematek</p>
        </div>

        {items.length ? (
          /* ✅ FIXED: Beautiful Light-Mode Frosted Glass Wrapper */
          <div className="rounded-3xl bg-stone-50/40 p-6 backdrop-blur-md shadow-xl shadow-stone-100">
            <GalleryViewer items={itemsWithUrls} />
          </div>
        ) : (
          /* ✅ FIXED: Light-Mode fallback message box */
          <article className="rounded-3xl bg-stone-50/40 p-8 text-stone-600 shadow-xl shadow-stone-100 backdrop-blur-md">
            No gallery items have been added yet. Create a Gallery document in Sanity Studio to show photos here.
          </article>
        )}
      </section>
    </SiteShell>
  )
}