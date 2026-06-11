import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ARTICLES_QUERY = `*[_type == "article"]{_id, title, heroImage, publishedAt, summary} | order(publishedAt desc)`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ArticlesPage() {
  const articles = await client.fetch<any[]>(ARTICLES_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Articles</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Long-form reads and resource guides</h1>
          <p className="text-lg text-slate-200">The article area is now available as a dedicated dynamic section alongside the newsroom.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((item) => (
            <article key={item._id} className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
              {item.heroImage ? (
                <div className="mb-4 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                  <Image
                    src={urlFor(item.heroImage).width(900).url()}
                    alt={item.title}
                    width={900}
                    height={500}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : null}
              <p className="text-sm text-cyan-100">{new Date(item.publishedAt ?? Date.now()).toLocaleDateString()}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-slate-200">{item.summary}</p>
              <Link href={`/articles/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`} className="mt-6 inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25">Open article</Link>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
