import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const BUILDING_QUERY = `*[_type == "building"]{_id, title, heroImage, location, facilities, description} | order(title asc)`

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BuildingPage() {
  const buildings = await client.fetch<any[]>(BUILDING_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Building Information</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Live building details from Sanity</h1>
          <p className="text-lg text-slate-200">Use this page for the main building overview, or open the facilities page for a dedicated amenities view.</p>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Link href="/building" className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/10">Building</Link>
          <Link href="/building/facility" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Facilities</Link>
        </nav>

        <div className="grid gap-6 md:grid-cols-2">
          {buildings.map((item) => (
            <article key={item._id} className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
              {item.heroImage ? (
                <div className="mb-4 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                  <Image
                    src={urlFor(item.heroImage).width(900).url()}
                    alt={item.title}
                    width={900}
                    height={500}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : null}
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Building</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.title}</h2>
              {item.location ? <p className="mt-3 text-slate-200">{item.location}</p> : null}
              {item.facilities?.length ? (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-100">
                  {item.facilities.map((facility: string) => (
                    <li key={facility}>{facility}</li>
                  ))}
                </ul>
              ) : null}
              {item.description?.length ? (
                <p className="mt-4 text-sm text-slate-200">{item.description[0]?.children?.map((child: any) => child.text).join(' ')}</p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
