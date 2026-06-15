import Link from 'next/link'
import { navItems } from '@/lib/siteContent'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-semibold uppercase tracking-[0.22em] text-stone-900">Sinematek</Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full border border-stone-200 bg-stone-50 px-3 py-2 transition hover:border-amber-800/40 hover:bg-amber-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-stone-200 bg-stone-100 text-stone-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sinematek. Built with Next.js and Sanity.io.</p>
          <p>Static storytelling pages, dynamic news and article sections, and Supabase-linked library references.</p>
        </div>
      </footer>
    </div>
  )
}
