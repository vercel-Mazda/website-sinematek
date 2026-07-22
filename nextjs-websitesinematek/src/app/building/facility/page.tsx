import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { FacilityCategoryTabs } from '@/components/facility-category-tabs'
import { client } from '@/sanity/client'
import { FACILITY_LIST_BY_LANTAI } from '@/lib/queries'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BuildingFacilityPage() {
  const facilities = await client.fetch<any[]>(FACILITY_LIST_BY_LANTAI, {}, { next: { revalidate: 0 } })

  const facilityGroups = [
    {
      key: 'archiving',
      label: 'Archiving & Preservation',
      facilities: facilities.filter((facility) => facility.category === 'archiving'),
    },
    {
      key: 'theaters',
      label: 'Public Theaters',
      facilities: facilities.filter((facility) => facility.category === 'theaters'),
    },
    {
      key: 'others',
      label: 'Lain-Lain',
      facilities: facilities.filter((facility) => facility.category === 'others'),
    },
  ]

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Fasilitas per Lantai</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Daftar fasilitas</h1>
          <p className="text-lg text-slate-200">Pilih lantai untuk melihat fasilitasnya. Klik nama fasilitas untuk membuka halaman detail dengan galeri horizontal.</p>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Link href="/building" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Building</Link>
          <Link href="/building/floor" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Floors</Link>
          <Link href="/building/facility" className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/10">Facilities</Link>
        </nav>

        <FacilityCategoryTabs groups={facilityGroups} />
      </section>
    </SiteShell>
  )
}
