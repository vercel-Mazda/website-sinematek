import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const BUILDING_QUERY = `*[_type == "building"]{_id, title, slug, order, heroImage, gallery, location, facilities[] {name, description, photo}, description} | order(order asc, title asc)`

function getPortableText(blocks: any[] = []) {
  return blocks
    .flatMap((block: any) => block.children ?? [])
    .map((child: any) => child.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BuildingPage() {
  const buildings = await client.fetch<any[]>(BUILDING_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Gedung dan Fasilitas</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Gedung dan Fasilitas</h1>
          <p className="text-lg text-slate-200">Lantai dan Fasilitas yang berada di ruang lingkup Gedung Pusat Perfilman Indonesia</p>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Link href="/building" className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/10">Gedung</Link>
          <Link href="/building/floor" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Lantai</Link>
          <Link href="/building/facility" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Fasilitas</Link>
        </nav>

        <div className="grid gap-6">
          {buildings.map((item) => (
            <article key={item._id} className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
              {urlFor(item.heroImage) ? (
                <div className="mb-4 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                  <Image
                    src={urlFor(item.heroImage)?.width(900).url() ?? ''}
                    alt={item.title}
                    width={900}
                    height={500}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ) : null}
              <p className="text-sm uppercase tracking-[0.35em] text-slate-100">Floor {item.order ?? '—'}</p>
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
                        {facility?.photo && urlFor(facility.photo) ? (
                          <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                            <Image
                              src={urlFor(facility.photo)?.width(600).url() ?? ''}
                              alt={name}
                              width={600}
                              height={360}
                              className="h-32 w-full object-cover"
                            />
                          </div>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              ) : null}
              {getPortableText(item.description) ? (
                <p className="mt-4 text-sm text-slate-200">{getPortableText(item.description)}</p>
              ) : null}
              
              {item.gallery?.length ? (
                <div className="mt-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
                  <div className="flex gap-3 min-w-[max-content]">
                    {item.gallery.map((photo: any, index: number) => {
                      const photoUrl = urlFor(photo)?.width(600).url()

                      return photoUrl ? (
                        <div key={`${item._id}-gallery-${index}`} className="min-w-full flex-none snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/90">
                          <Image
                            src={photoUrl}
                            alt={`${item.title} photo ${index + 1}`}
                            width={600}
                            height={360}
                            className="h-72 w-full object-cover"
                          />
                        </div>
                      ) : null
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
