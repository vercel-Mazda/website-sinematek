import Link from 'next/link'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const LIBRARY_QUERY = `*[_type == "library"][0]{title, excerpt, mainImage, gallery, body, libraryUrl, searchFilmUrl}`

export default async function LibraryPage() {
  const library = await client.fetch<any>(LIBRARY_QUERY, {}, { next: { revalidate: 0 } })
  const primaryLink = library?.searchFilmUrl || library?.libraryUrl || 'https://search.pusatperfilman.com'
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Perpustakaan Sinematek</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">{library?.title || 'Perpustakaan Sinematek'}</h1>
          {library?.excerpt ? <p className="text-lg text-slate-200">{library.excerpt}</p> : null}
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          {library?.mainImage ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10">
              <Image src={urlFor(library.mainImage).width(1200).url()} alt={library.mainImage?.alt || 'Perpustakaan Sinematek'} width={1200} height={700} className="h-auto w-full object-cover" />
            </div>
          ) : null}
          {Array.isArray(library?.body) && library.body.length ? (
            <div className="article-body space-y-5 text-base leading-7 text-slate-200 sm:text-lg">
              <PortableText value={library.body} />
            </div>
          ) : (
            <p className="text-slate-300">Deskripsi Perpustakaan Sinematek belum ditambahkan.</p>
          )}
          {Array.isArray(library?.gallery) && library.gallery.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {library.gallery.map((photo: any, index: number) => (
                <div key={photo?.asset?._ref || index} className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  <Image src={urlFor(photo).width(800).url()} alt={photo?.alt || `Galeri Perpustakaan Sinematek ${index + 1}`} width={800} height={600} className="h-64 w-full object-cover" />
                  {photo?.caption ? <p className="p-3 text-sm text-slate-300">{photo.caption}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
          <h2 className="mt-8 text-2xl font-semibold text-white">Buka tautan perpustakaan</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href={primaryLink} target="_blank" rel="noreferrer" className="rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25">Cari koleksi film</Link>
            <Link href="/" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10">Return to homepage</Link>
          </div>
        </article>
      </section>
    </SiteShell>
  )
}
