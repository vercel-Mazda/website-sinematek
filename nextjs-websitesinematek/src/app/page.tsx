import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ABOUT_QUERY = `*[_type == "about"][0]{title, heroImage}`
const NEWS_QUERY = `*[_type == "news"]{_id, title, "slug": slug.current, mainImage, publishedAt, excerpt} | order(publishedAt desc)[0...3]`
const ARTICLES_QUERY = `*[_type == "article"]{_id, title, "slug": slug.current, mainImage, publishedAt, excerpt} | order(publishedAt desc)[0...3]`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function HomePage() {
  const about = await client.fetch<any>(ABOUT_QUERY, {}, { next: { revalidate: 0 } })
  const newsItems = await client.fetch<any[]>(NEWS_QUERY, {}, { next: { revalidate: 0 } })
  const articleItems = await client.fetch<any[]>(ARTICLES_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <article className="overflow-hidden rounded-[36px] border border-stone-200/70 bg-white/90 p-6 shadow-[0_25px_60px_rgba(120,90,60,0.12)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">YPPHUI • Sinematek</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
                Merawat warisan sinema Indonesia dengan ragam karya dan ruang inspirasi.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
                Dari pelestarian sejarah hingga pengembangan ekosistem perfilman, YPPHUI hadir sebagai pusat pengetahuan, koleksi, dan kolaborasi bagi generasi baru.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/organizations" className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-700/40 hover:bg-amber-50">
                  Jelajahi organisasi
                </Link>
                <Link href="/building" className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-700/40 hover:bg-amber-50">
                  Lihat fasilitas
                </Link>
                <Link href="https://search.pusatperfilman.com" target="_blank" rel="noreferrer" className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-700/40 hover:bg-amber-50">
                  Cari koleksi perfilman
                </Link>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <p className="text-2xl font-semibold text-stone-900">3+</p>
                  <p className="mt-1 text-sm text-stone-600">Unit organisasi</p>
                </div>
                <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <p className="text-2xl font-semibold text-stone-900">100+</p>
                  <p className="mt-1 text-sm text-stone-600">Koleksi referensi</p>
                </div>
                <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <p className="text-2xl font-semibold text-stone-900">24/7</p>
                  <p className="mt-1 text-sm text-stone-600">Ruang inspirasi</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top_left,rgba(166,124,82,0.24),transparent_60%)]" />
              {about?.heroImage ? (
                <div className="relative overflow-hidden rounded-[32px] border border-stone-200 bg-stone-50 shadow-xl">
                  <Image
                    src={urlFor(about.heroImage).width(1200).url()}
                    alt={about?.title ?? 'YPPHUI hero image'}
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex min-h-[360px] items-center justify-center rounded-[32px] border border-stone-200 bg-stone-50 text-center text-stone-500">
                  Foto utama akan tampil setelah konten hero tersedia.
                </div>
              )}
            </div>
          </div>
        </article>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[28px] border border-stone-200/80 bg-white/90 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Organisasi</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Jelajah ekosistem perfilman di bawah YPPHUI</h3>
            <p className="mt-3 text-stone-700">Sinematek, Citra Film School, dan lembaga pendukung lainnya hadir untuk memperluas akses ilmu dan pengalaman.</p>
            <Link href="/organizations" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Lihat Organisasi</Link>
          </article>

          <article className="rounded-[28px] border border-stone-200/80 bg-white/90 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Gedung & Fasilitas</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Temukan ruang yang mendukung pembelajaran dan produksi</h3>
            <p className="mt-3 text-stone-700">Informasi tentang gedung, fasilitas, dan suasana kerja yang tersedia untuk komunitas.</p>
            <Link href="/building" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Lihat Gedung dan Fasilitas</Link>
          </article>

          <article className="rounded-[28px] border border-stone-200/80 bg-white/90 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Perpustakaan Sinematek</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Akses koleksi dan bahan referensi sinema</h3>
            <p className="mt-3 text-stone-700">Jelajahi pustaka yang memperkaya pengetahuan dan memperkuat praktik perfilman.</p>
            <Link href="/library" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Lihat Perpustakaan</Link>
          </article>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-[32px] border border-stone-200/80 bg-white/90 p-6 shadow-[0_20px_50px_rgba(34,26,19,0.18)] sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Berita</p>
                <h2 className="mt-3 text-2xl font-semibold text-stone-900">Berita Terkini</h2>
              </div>
              <Link href="/news" className="text-sm font-medium text-stone-700 transition hover:text-amber-800">Lihat semua</Link>
            </div>
            <div className="mt-6 space-y-4">
              {newsItems?.length ? newsItems.map((item) => {
                const slug = item.slug || item.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                return (
                  <Link key={item._id} href={`/news/${slug}`} className="block">
                    <article className="rounded-2xl border border-white/10 bg-white/8 p-4 transition hover:bg-white/12">
                      {item.mainImage ? (
                        <div className="mb-4 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                          <Image
                            src={urlFor(item.mainImage).width(900).url()}
                            alt={item.title}
                            width={900}
                            height={500}
                            className="h-auto w-full object-cover"
                          />
                        </div>
                      ) : null}
                      <p className="text-sm text-amber-200">{new Date(item.publishedAt ?? Date.now()).toLocaleDateString()}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-stone-300">{item.excerpt}</p>
                    </article>
                  </Link>
                )
              }) : (
                <p className="rounded-2xl border border-white/10 bg-white/8 p-4 text-stone-300">Belum ada berita terbaru.</p>
              )}
            </div>
          </article>

          <article className="rounded-[32px] border border-stone-200/80 bg-white/90 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Artikel</p>
                <h2 className="mt-3 text-2xl font-semibold text-stone-900">Bacaan Referensi</h2>
              </div>
              <Link href="/articles" className="text-sm font-medium text-stone-600 transition hover:text-stone-900">Lihat semua</Link>
            </div>
            <div className="mt-6 space-y-4">
              {articleItems?.length ? articleItems.map((item) => {
                const slug = item.slug || item.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                return (
                  <Link key={item._id} href={`/articles/${slug}`} className="block">
                    <article className="rounded-2xl border border-stone-200 bg-stone-50 p-4 transition hover:-translate-y-0.5 hover:border-amber-800/25 hover:bg-amber-50/50">
                      {item.mainImage ? (
                        <div className="mb-4 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                          <Image
                            src={urlFor(item.mainImage).width(900).url()}
                            alt={item.title}
                            width={900}
                            height={500}
                            className="h-auto w-full object-cover"
                          />
                        </div>
                      ) : null}
                      <p className="text-sm text-amber-800">{new Date(item.publishedAt ?? Date.now()).toLocaleDateString()}</p>
                      <h3 className="mt-2 text-xl font-semibold text-stone-900">{item.title}</h3>
                      <p className="mt-2 text-stone-700">{item.excerpt}</p>
                    </article>
                  </Link>
                )
              }) : (
                <p className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-stone-700">Belum ada artikel terbaru.</p>
              )}
            </div>
          </article>
        </section>
      </section>
    </SiteShell>
  )
}
              