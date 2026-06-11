import Link from 'next/link'
import { navItems } from '@/lib/siteContent'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#08111f_0%,#101b2a_45%,#06101d_100%)] text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-semibold tracking-[0.22em] text-white uppercase">Sinematek</Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 transition hover:border-cyan-400/70 hover:bg-cyan-400/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 bg-slate-950/95 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sinematek. Built with Next.js and Sanity.io.</p>
          <p>Static storytelling pages, dynamic news and article sections, and Supabase-linked library references.</p>
        </div>
      </footer>
    </div>
  )
}
