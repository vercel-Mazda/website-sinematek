import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const BUILDING_QUERY = `*[_type == "building" && slug.current == $slug][0]{_id, title, heroImage, gallery, location, order, facilities[] {name, description, photo}, description}`

function getPortableText(blocks: any[] = []) {
  return blocks
    .flatMap((block: any) => block.children ?? [])
    .map((child: any) => child.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export default async function BuildingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await client.fetch<any>(BUILDING_QUERY, { slug }, { next: { revalidate: 0 } })

  if (!item) {
    notFound()
  }

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/building" className="text-sm text-cyan-100 hover:text-white">← Kembali ke Informasi Gedung</Link>
        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          {urlFor(item.heroImage) ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(item.heroImage)?.width(1200).url() ?? ''}
                alt={item.title}
                width={1200}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Gedung</p>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Lantai {item.order ?? '—'}</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          {item.location ? <p className="mt-2 text-slate-300">{item.location}</p> : null}
          {item.facilities?.length ? (
            <ul className="mt-4 space-y-3 text-slate-100">
              {item.facilities.map((facility: any, index: number) => {
                const name = typeof facility === 'string' ? facility : facility?.name
                const description = typeof facility === 'string' ? '' : facility?.description

                return (
                  <li key={`${item._id}-${name || index}`} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="font-semibold text-white">{name}</p>
                    {description ? <p className="mt-1 text-slate-200">{description}</p> : null}
                    {facility?.photo && urlFor(facility.photo) ? (
                      <div className="mt-3 overflow-hidden rounded-2xl border border-white/10">
                        <Image
                          src={urlFor(facility.photo)?.width(900).url() ?? ''}
                          alt={name}
                          width={900}
                          height={500}
                          className="h-40 w-full object-cover"
                        />
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          ) : null}
          {getPortableText(item.description) ? (
            <p className="mt-4 text-slate-200">{getPortableText(item.description)}</p>
          ) : null}
          {item.gallery?.length ? (
            <div className="mt-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
              <div className="flex gap-4 min-w-[max-content]">
                {item.gallery.map((photo: any, index: number) => {
                  const photoUrl = urlFor(photo)?.width(1200).url()

                  return photoUrl ? (
                    <div key={`${item._id}-gallery-${index}`} className="min-w-full flex-none snap-start overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                      <Image
                        src={photoUrl}
                        alt={`${item.title} photo ${index + 1}`}
                        width={1200}
                        height={700}
                        className="h-[20rem] w-full object-cover"
                      />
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
