import { defineQuery } from 'next-sanity'
import { NextResponse } from 'next/server'

import { urlFor } from '@/lib/sanityImage'
import { client } from '@/sanity/client'

const ALLOWED_ORIGINS = new Set([
  'https://pusatperfilman.com',
  'https://www.pusatperfilman.com',
  'https://sinematek.pusatperfilman.com',
])

const NEWS_QUERY = defineQuery(`
  *[_type == "news"] | order(publishedAt desc)[0...3] {
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage
  }
`)

const ARTICLES_QUERY = defineQuery(`
  *[_type == "article"] | order(publishedAt desc)[0...3] {
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage
  }
`)

type ContentType = 'news' | 'articles'

type SanityCard = {
  title: string
  slug?: string | null
  excerpt?: string | null
  publishedAt?: string | null
  mainImage?: {
    asset?: {
      _ref?: string
      _id?: string
    }
  } | null
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function responseHeaders(origin: string | null) {
  const headers = new Headers({
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    Vary: 'Origin',
  })

  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
  }

  return headers
}

function toCards(items: SanityCard[], type: ContentType) {
  return items.map((item) => {
    const slug = item.slug || slugify(item.title)

    return {
      title: item.title,
      summary: item.excerpt ?? '',
      publishedAt: item.publishedAt ?? null,
      imageUrl: item.mainImage
        ? urlFor(item.mainImage).width(720).url() || null
        : null,
      href: slug ? `/${type}/${slug}` : `/${type}`,
    }
  })
}

export async function GET(request: Request) {
  const origin = request.headers.get('origin')

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return NextResponse.json(
      { error: 'Origin not allowed' },
      { status: 403, headers: responseHeaders(null) },
    )
  }

  const [news, articles] = await Promise.all([
    client.fetch<SanityCard[]>(NEWS_QUERY, {}, { next: { revalidate: 300 } }),
    client.fetch<SanityCard[]>(ARTICLES_QUERY, {}, { next: { revalidate: 300 } }),
  ])

  return NextResponse.json(
    {
      news: toCards(news, 'news'),
      articles: toCards(articles, 'articles'),
    },
    { headers: responseHeaders(origin) },
  )
}

export function OPTIONS(request: Request) {
  const origin = request.headers.get('origin')

  return new NextResponse(null, {
    status: origin && !ALLOWED_ORIGINS.has(origin) ? 403 : 204,
    headers: responseHeaders(origin),
  })
}
