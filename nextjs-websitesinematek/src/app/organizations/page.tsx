import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ORGANIZATIONS_QUERY = `*[_type == "organization"]{_id, title, slug, order, heroImage, gallery, category, summary, description} | order(order asc, title asc)`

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

/* ==========================================================================
   1. FEATURED CARD (Top Main Organization)
   ========================================================================== */
function FeaturedCard({ item }: { item: any }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
      {item.heroImage ? (
        // Constrained width (max-w-xl) to make the main organization picture smaller
        <div className="mx-auto mb-6 max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-black/20">
          <Image
            src={urlFor(item.heroImage).width(600).url()}
            alt={item.title}
            width={600}
            height={350}
            className="h-56 w-full object-cover sm:h-64 md:h-72"
          />
        </div>
      ) : null}
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">{item.category}</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">{item.title}</h2>
      <p className="mt-3 text-slate-200">{item.summary || getPortableText(item.description)}</p>
      
      {item.gallery?.length ? (
        <div className="mt-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory">
          <div className="flex gap-3 min-w-[max-content]">
            {item.gallery.slice(0, 4).map((photo: any, index: number) => (
              <div key={`${item._id}-feat-${index}`} className="min-w-full flex-none snap-start overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                <Image
                  src={urlFor(photo).width(600).url()}
                  alt={`${item.title} photo ${index + 1}`}
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      
      <div className="mt-6">
        <Link
          href={`/organizations/${item.slug?.current ?? item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
          className="inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25"
        >
          {item.title}
        </Link>
      </div>
    </article>
  )
}

/* ==========================================================================
   2. LIST CARD (Horizontal Scrolling Organizations)
   ========================================================================== */
function ListCard({ item }: { item: any }) {
  return (
    // Fixed widths allocated for standard sizing during horizontal viewports
    <article className="flex w-[290px] flex-none flex-col justify-between rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md sm:w-[360px]">
      <div>
        {item.heroImage ? (
          <div className="mb-4 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
            <Image
              src={urlFor(item.heroImage).width(400).url()}
              alt={item.title}
              width={400}
              height={240}
              className="h-40 w-full object-cover sm:h-48"
            />
          </div>
        ) : null}
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-100">{item.category}</p>
        <h2 className="mt-2 text-xl font-semibold text-white line-clamp-1">{item.title}</h2>
        <p className="mt-2 text-sm text-slate-200 line-clamp-3">
          {item.summary || getPortableText(item.description)}
        </p>
        
        {/* Rendered as static grid boxes to prevent inner vs outer scrolling gesture conflicts */}
        {item.gallery?.length ? (
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {item.gallery.slice(0, 4).map((photo: any, index: number) => (
              <div key={`${item._id}-list-${index}`} className="aspect-square overflow-hidden rounded-lg border border-white/10 bg-black/20">
                <Image
                  src={urlFor(photo).width(100).url()}
                  alt={`${item.title} thumb ${index + 1}`}
                  width={100}
                  height={100}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <Link
          href={`/organizations/${item.slug?.current ?? item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
          className="inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/25"
        >
          {item.title}
        </Link>
      </div>
    </article>
  )
}

/* ==========================================================================
   MAIN PAGE COMPONENT
   ========================================================================== */
export default async function OrganizationsPage() {
  const organizations = await client.fetch<any[]>(ORGANIZATIONS_QUERY, {}, { next: { revalidate: 0 } })

  const [featured, ...remaining] = organizations ?? []

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Organisasi</p>
          <h1 className="text-4xl font-semibold text-white sm:text-4xl">Beberapa organisasi yang terdapat di bawah naungan YPPHUI</h1>
        </div>

        {/* 1. Main Featured Card (Smaller Hero Viewport) */}
        {featured && (
          <div className="w-full">
            <FeaturedCard item={featured} />
          </div>
        )}

        {/* 2. Remaining Cards Container (Full Screen Edge-to-Edge Horizontal Scroll Feed) */}
        {remaining.length > 0 && (
          <div className="-mx-4 overflow-x-auto px-4 pb-6 scroll-smooth snap-x snap-mandatory sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="flex gap-6 pb-2 w-max">
              {remaining.map((item) => (
                <ListCard key={item._id} item={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </SiteShell>
  )
}