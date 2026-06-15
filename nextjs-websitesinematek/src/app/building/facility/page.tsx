import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const BUILDING_QUERY = `*[_type == "building"]{_id, title, location, facilities[] {name, description, photo}, description} | order(title asc)`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BuildingFacilityPage() {
  const buildings = await client.fetch<any[]>(BUILDING_QUERY, {}, { next: { revalidate: 0 } })

  const facilityItems = buildings
    .flatMap((item) =>
      (item.facilities ?? []).map((facility: any) => ({
        label: typeof facility === 'string' ? facility : facility?.name,
        description: typeof facility === 'string' ? '' : facility?.description,
        photo: typeof facility === 'string' ? null : facility?.photo,
        building: item.title,
        location: item.location,
      }))
    )
    .sort((a, b) => a.label.localeCompare(b.label))

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Building Information</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Facilities overview</h1>
          <p className="text-lg text-slate-200">This page keeps the facility view separate under the same Building Information section.</p>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Link href="/building" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Building</Link>
          <Link href="/building/facility" className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/10">Facilities</Link>
        </nav>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {buildings.map((item) => (
            <article key={item._id} className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Facility list</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.title}</h2>
              {item.location ? <p className="mt-3 text-slate-200">{item.location}</p> : null}
              {item.facilities?.length ? (
                <ul className="mt-4 space-y-3 text-slate-100">
                  {item.facilities.map((facility: any, index: number) => {
                    const name = typeof facility === 'string' ? facility : facility?.name
                    const description = typeof facility === 'string' ? '' : facility?.description

                    return (
                      <li key={`${item._id}-${name || index}`} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                        <p className="font-semibold text-white">{name}</p>
                        {description ? <p className="mt-1 text-sm text-slate-200">{description}</p> : null}
                        {facility?.photo ? (
                          <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                            <Image
                              src={urlFor(facility.photo).width(600).url()}
                              alt={name}
                              width={600}
                              height={360}
                              className="h-28 w-full object-cover"
                            />
                          </div>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-slate-300">No facility entries are available for this building yet.</p>
              )}
            </article>
          ))}
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Quick facilities index</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">All facilities at a glance</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {facilityItems.map((entry) => (
              <li key={`${entry.building}-${entry.label}`} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-slate-100">
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-100">{entry.building}</p>
                <p className="mt-2 font-medium text-white">{entry.label}</p>
                {entry.description ? <p className="mt-2 text-sm text-slate-200">{entry.description}</p> : null}
                {entry.photo ? (
                  <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={urlFor(entry.photo).width(600).url()}
                      alt={entry.label}
                      width={600}
                      height={360}
                      className="h-24 w-full object-cover"
                    />
                  </div>
                ) : null}
                {entry.location ? <p className="mt-2 text-sm text-slate-300">{entry.location}</p> : null}
              </li>
            ))}
          </ul>
        </article>
      </section>
    </SiteShell>
  )
}
