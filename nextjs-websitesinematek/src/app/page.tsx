import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { articleItems, contactDetails, newsItems } from '@/lib/siteContent'

const ABOUT_QUERY = `*[_type == "about"][0]{title, heroImage, body}`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function HomePage() {

  return (
    <SiteShell>
      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <article className="rounded-[32px] border border-stone-200 bg-white/95 p-8 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md sm:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-800">Sinematek</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">A modern website with static sections and dynamic newsroom content.</h1>
          <p className="mt-5 max-w-xl text-lg text-stone-700">This site now covers About, Organizations, Building Information, Library, Contact, News, and Articles, with dedicated sub-pages for the requested organization and building tabs.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/organizations" className="rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Browse organizations</Link>
            <Link href="/building" className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-50">Review building info</Link>
            <Link href="/library" className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-50">Library & contact</Link>
          </div>
        </article>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-[28px] border border-stone-200 bg-white/95 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-800">Organizations</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Four dedicated pages</h3>
            <p className="mt-3 text-stone-700">Research Hub, Education Center, Community Program, and Innovation Lab now each have their own destination.</p>
            <Link href="/organizations" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Open organization pages</Link>
          </article>

          <article className="rounded-[28px] border border-stone-200 bg-white/95 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-800">Building</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Map and facilities</h3>
            <p className="mt-3 text-stone-700">The building section includes dedicated map and facilities tabs for the campus overview.</p>
            <Link href="/building" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Open building pages</Link>
          </article>

          <article className="rounded-[28px] border border-stone-200 bg-white/95 p-6 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-800">Library</p>
            <h3 className="mt-3 text-xl font-semibold text-stone-900">Supabase link</h3>
            <p className="mt-3 text-stone-700">The library page links out to the external database reference while keeping site navigation intact.</p>
            <Link href="/library" className="mt-5 inline-flex rounded-full border border-amber-800/20 bg-amber-50 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-amber-800/40 hover:bg-amber-100">Open library page</Link>
          </article>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">News</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Recent updates</h2>
              </div>
              <Link href="/news" className="text-sm text-cyan-100 hover:text-white">View all</Link>
            </div>
            <div className="mt-6 space-y-4">
              {newsItems.map((item) => (
                <article key={item.slug} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  <p className="text-sm text-cyan-100">{new Date(item.date).toLocaleDateString()}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-200">{item.summary}</p>
                </article>
              ))}
            </div>
          </article>

          <article className="rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Articles</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Reference reads</h2>
              </div>
              <Link href="/articles" className="text-sm text-cyan-100 hover:text-white">View all</Link>
            </div>
            <div className="mt-6 space-y-4">
              {articleItems.map((item) => (
                <article key={item.slug} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  <p className="text-sm text-cyan-100">{new Date(item.date).toLocaleDateString()}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-200">{item.summary}</p>
                </article>
              ))}
            </div>
          </article>
        </section>

        <section id="contact" className="rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Contact</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Reach the team</h2>
          <ul className="mt-4 space-y-2 text-slate-200">
            <li>Email: {contactDetails.email}</li>
            <li>Phone: {contactDetails.phone}</li>
            <li>Address: {contactDetails.address}</li>
          </ul>
        </section>
      </section>
    </SiteShell>
  )
}
