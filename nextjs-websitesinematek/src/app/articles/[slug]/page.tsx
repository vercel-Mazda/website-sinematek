import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'

import { SiteShell } from '@/components/site-shell'
import { ProtectedArticle } from '@/components/protected-article'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'
import { createArticleVerificationCode } from '@/lib/articleProtection'

const ARTICLES_QUERY = `*[_type == "article"]{_id, title, "slug": slug.current, mainImage, publishedAt, _updatedAt, excerpt, body} | order(publishedAt desc)`

type ArticleItem = {
  _id: string
  title: string
  slug?: string
  mainImage?: unknown
  publishedAt?: string
  _updatedAt?: string
  excerpt?: string
  body?: Parameters<typeof PortableText>[0]['value']
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const articles = await client.fetch<ArticleItem[]>(ARTICLES_QUERY, {}, { next: { revalidate: 0 } })
  const item = articles.find((entry) => (entry.slug || slugify(entry.title)) === slug)

  if (!item) {
    notFound()
  }

  const updatedAt = item._updatedAt ?? item.publishedAt
  const verificationCode = createArticleVerificationCode(slug, updatedAt)

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/articles" className="text-sm text-cyan-100 hover:text-white">← Kembali ke Artikel</Link>
        <ProtectedArticle
          title={item.title}
          canonicalUrl={`https://sinematek.pusatperfilman.com/articles/${slug}`}
          typeLabel="Artikel"
          updatedAt={updatedAt}
          verificationCode={verificationCode}
        >
          {item.mainImage ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(item.mainImage).width(1200).url()}
                alt={item.title}
                width={1200}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Artikel</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          <p className="mt-2 text-sm text-slate-300">
            {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString('id-ID') : '-'}
          </p>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">{item.excerpt}</p>
          {Array.isArray(item.body) && item.body.length ? (
            <div className="article-body mt-8 space-y-5 text-base leading-7 text-slate-200 sm:text-lg">
              <PortableText value={item.body} />
            </div>
          ) : null}
        </ProtectedArticle>
      </section>
    </SiteShell>
  )
}
