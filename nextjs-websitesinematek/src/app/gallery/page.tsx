import Image from 'next/image'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const GALLERY_QUERY = `*[_type == "gallery"]{_id, title, photo, description, location} | order(_createdAt desc)`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function GalleryPage() {
  const items = await client.fetch<any[]>(GALLERY_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Gallery</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Photo gallery</h1>
          <p className="text-lg text-slate-200">Add one photo, one description, and one location per item in Sanity Studio.</p>
        </div>

        {items.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <article key={item._id} className="rounded-3xl border border-stone-200 bg-white/95 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
                {item.photo ? (
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                    <Image
                      src={urlFor(item.photo).width(900).url()}
                      alt={item.title}
                      width={900}
                      height={560}
                      className="h-56 w-full object-cover"
                    />
                  </div>
                ) : null}
                <h2 className="mt-4 text-2xl font-semibold text-stone-900">{item.title}</h2>
                {item.location ? <p className="mt-2 text-sm uppercase tracking-[0.25em] text-amber-800">{item.location}</p> : null}
                {item.description ? <p className="mt-3 text-stone-700">{item.description}</p> : null}
              </article>
            ))}
          </div>
        ) : (
          <article className="rounded-3xl border border-white/10 bg-white/8 p-8 text-slate-200 shadow-2xl shadow-black/30 backdrop-blur-md">
            No gallery items have been added yet. Create a Gallery document in Sanity Studio to show photos here.
          </article>
        )}
      </section>
    </SiteShell>
  )
}
