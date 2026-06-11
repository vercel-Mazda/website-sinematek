import Link from 'next/link'
import { SiteShell } from '@/components/site-shell'
import { contactDetails } from '@/lib/siteContent'

export default function LibraryPage() {
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Library</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Supabase-backed database access</h1>
          <p className="text-lg text-slate-200">The library page is set up to link out to your external database source while keeping the site navigation in place.</p>
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          <h2 className="text-2xl font-semibold text-white">Open the database portal</h2>
          <p className="mt-4 text-slate-200">Use the Supabase catalog link below to access the library records outside of Sanity. Replace the URL when your production database endpoint is ready.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="https://supabase.com" target="_blank" rel="noreferrer" className="rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25">Open Supabase Database</Link>
            <Link href="/" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10">Return to homepage</Link>
          </div>
        </article>

        <article id="contact" className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-slate-200">
            <li>Email: {contactDetails.email}</li>
            <li>Phone: {contactDetails.phone}</li>
            <li>Address: {contactDetails.address}</li>
          </ul>
        </article>
      </section>
    </SiteShell>
  )
}
