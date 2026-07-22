import Link from 'next/link'
import { navGroups, quickLinks } from '@/lib/siteContent'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold uppercase tracking-[0.26em] text-white">
              Y
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">YPPHUI</p>
              <p className="text-sm text-stone-600">Sinematek</p>
            </div>
          </Link>
          <nav className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
            {navGroups.map((group) => (
              <details key={group.label} className="group relative">
                <summary className="list-none cursor-pointer rounded-full border border-stone-200/80 bg-white/80 px-3 py-2 font-medium transition hover:-translate-y-0.5 hover:border-amber-800/30 hover:bg-amber-50">
                  <span className="flex items-center gap-1">
                    {group.label}
                    <span className="text-[10px] text-stone-500">▾</span>
                  </span>
                </summary>
                <div className="absolute left-0 top-full z-20 mt-2 min-w-[190px] rounded-2xl border border-stone-200/80 bg-white p-2 shadow-xl shadow-stone-200/60">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm text-stone-700 transition hover:bg-amber-50 hover:text-stone-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full border border-stone-200/80 bg-white/80 px-3 py-2 font-medium transition hover:-translate-y-0.5 hover:border-amber-800/30 hover:bg-amber-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-stone-200/80 bg-stone-100/80 text-stone-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 YPPHUI. All rights reserved.</p>
          <p className="text-stone-500">Mempertahankan warisan sinema Indonesia.</p>
        </div>
      </footer>
    </div>
  )
}
