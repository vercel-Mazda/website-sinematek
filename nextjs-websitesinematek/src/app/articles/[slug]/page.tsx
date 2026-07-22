import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ARTICLES_QUERY = `*[_type == "article"]{_id, title, heroImage, publishedAt, summary} | order(publishedAt desc)`

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const articles = await client.fetch<any[]>(ARTICLES_QUERY, {}, { next: { revalidate: 0 } })
  const item = articles.find((entry) => slugify(entry.title) === slug)

  if (!item) {
    notFound()
  }

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/articles" className="text-sm text-cyan-100 hover:text-white">← Kembali ke Artikel</Link>
        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          {item.heroImage ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(item.heroImage).width(1200).url()}
                alt={item.title}
                width={1200}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Artikel</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          <p className="mt-2 text-sm text-slate-300">{new Date(item.publishedAt ?? Date.now()).toLocaleDateString()}</p>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">{item.summary}</p>
        </article>
      </section>
    </SiteShell>
  )
}
