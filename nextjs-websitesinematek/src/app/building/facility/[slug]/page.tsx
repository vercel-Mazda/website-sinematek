import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'
import { FACILITY_BY_SLUG } from '@/lib/queries'

type Params = { slug: string | string[] }

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function FacilityDetailPage({ params }: { params: Params }) {
  const resolvedParams = await Promise.resolve(params as any)
  const rawSlug = resolvedParams.slug
  const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug
  if (!slug) {
    notFound()
  }

  const facility = await client.fetch<any>(FACILITY_BY_SLUG, { slug }, { next: { revalidate: 0 } })

  if (!facility) {
    notFound()
  }

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/building/facility" className="text-sm text-cyan-100 hover:text-white">← Kembali ke daftar fasilitas</Link>
        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Lantai {facility.Lantai ?? '—'}</p>
            <h1 className="text-4xl font-semibold text-white">{facility.name}</h1>
            {facility.description ? <p className="text-slate-300">{facility.description}</p> : null}
          </div>

          {facility.photo && urlFor(facility.photo) ? (
            <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(facility.photo)?.width(1200).url() ?? ''}
                alt={facility.photo?.alt ?? facility.name}
                width={1200}
                height={700}
                className="h-[28rem] w-full object-cover"
              />
              {facility.photo?.description ? (
                <p className="mt-2 text-sm text-slate-300">{facility.photo.description}</p>
              ) : null}
            </div>
          ) : null}

          {facility.gallery?.length ? (
            <div className="mt-8 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
              <div className="flex gap-4 min-w-[max-content]">
                {facility.gallery.map((photo: any, index: number) => {
                  const photoUrl = urlFor(photo)?.width(1200).url()
                  return photoUrl ? (
                    <div key={`${facility._id}-gallery-${index}`} className="min-w-[80%] flex-none snap-start overflow-hidden rounded-3xl border border-white/10 bg-black/20 md:min-w-[45%] lg:min-w-[35%]">
                      <Image
                        src={photoUrl}
                        alt={photo?.alt ?? `${facility.name} photo ${index + 1}`}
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
        </article>
      </section>
    </SiteShell>
  )
}
