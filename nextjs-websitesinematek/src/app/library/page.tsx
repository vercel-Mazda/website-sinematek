import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { contactDetails } from '@/lib/siteContent'

const SETTINGS_QUERY = `*[_type == "library"][0]{libraryUrl, searchFilmUrl}`

export default async function LibraryPage() {
  const settings = await client.fetch<any>(SETTINGS_QUERY, {}, { next: { revalidate: 0 } })
  const primaryLink = settings?.searchFilmUrl || settings?.libraryUrl
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Perpustakaan</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Akses database publik Perpustakaan Sinematek</h1>
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          <h2 className="text-2xl font-semibold text-white">Buka tautan perpustakaan</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {primaryLink ? (
              <Link href={primaryLink} target="_blank" rel="noreferrer" className="rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25">Open link</Link>
            ) : (
              <p className="text-sm text-slate-300">Add the Search Film Link in the Sanity Studio “Perpustakaan” document to show the CTA here.</p>
            )}
            <Link href="/" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10">Return to homepage</Link>
          </div>
        </article>
      </section>
    </SiteShell>
  )
}
