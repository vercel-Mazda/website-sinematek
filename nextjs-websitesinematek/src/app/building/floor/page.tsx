import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'
import { FLOOR_LIST_QUERY } from '@/lib/queries'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function BuildingFloorPage() {
  const floors = await client.fetch<any[]>(FLOOR_LIST_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Lantai Gedung</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Lantai dan galeri</h1>
          <p className="text-lg text-slate-200">Lihat setiap lantai dengan foto hero dan galeri horizontal untuk suasana ruangan.</p>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Link href="/building" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Building</Link>
          <Link href="/building/floor" className="rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-50 shadow-lg shadow-cyan-500/10">Floors</Link>
          <Link href="/building/facility" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Facilities</Link>
        </nav>

        {floors.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/8 p-6 text-slate-300">Tidak ada lantai yang tersedia.</div>
        ) : (
          <div className="space-y-10">
            {floors.map((floor) => (
              <article key={floor._id} className="rounded-3xl border border-white/10 bg-black/20 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
                <div className="flex flex-col gap-6">
                  {floor.heroImage && urlFor(floor.heroImage) ? (
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                      <Image
                        src={urlFor(floor.heroImage)?.width(1200).url() ?? ''}
                        alt={floor.heroImage?.alt ?? floor.Floor}
                        width={1200}
                        height={700}
                        className="h-[24rem] w-full object-cover"
                      />
                      {floor.heroImage?.description ? (
                        <p className="mt-2 text-sm text-slate-300">{floor.heroImage.description}</p>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Lantai {floor.order ?? '—'}</p>
                    <h2 className="text-3xl font-semibold text-white">{floor.Floor}</h2>
                    {floor.deskripsi ? <p className="text-slate-300">{floor.deskripsi}</p> : null}
                    <Link
                      href={`/building/floor/${floor.slug}`}
                      className="inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25"
                    >
                      View floor details
                    </Link>
                  </div>

                  {floor.gallery?.length ? (
                    <div className="overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
                      <div className="flex gap-4 min-w-[max-content]">
                        {floor.gallery.map((photo: any, index: number) => {
                          const photoUrl = urlFor(photo)?.width(1200).url()
                          return photoUrl ? (
                            <div key={`${floor._id}-gallery-${index}`} className="min-w-[80%] flex-none snap-start overflow-hidden rounded-3xl border border-white/10 bg-black/20 md:min-w-[45%] lg:min-w-[35%]">
                              <Image
                                src={photoUrl}
                                alt={photo?.alt ?? `${floor.Floor} photo ${index + 1}`}
                                width={1200}
                                height={700}
                                className="h-[20rem] w-full object-cover"
                              />
                              {photo?.description ? (
                                <p className="mt-2 text-sm text-slate-300">{photo.description}</p>
                              ) : null}
                            </div>
                          ) : null
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </SiteShell>
  )
}
