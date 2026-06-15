import Image from 'next/image'
import Link from 'next/link'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ORGANIZATIONS_QUERY = `*[_type == "organization"]{_id, title, heroImage, gallery, category, summary, description} | order(title asc)`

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

export default async function OrganizationsPage() {
  const organizations = await client.fetch<any[]>(ORGANIZATIONS_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Organizations</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Four focus areas with dedicated pages</h1>
          <p className="text-lg text-slate-200">Each organization page is now linked as an individual destination to support the new sub-tab flow in the site map.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {organizations.map((item) => (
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
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">{item.category}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-slate-200">{item.summary || getPortableText(item.description)}</p>
              {item.gallery?.length ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {item.gallery.slice(0, 4).map((photo: any, index: number) => (
                    <div key={`${item._id}-${index}`} className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                      <Image
                        src={urlFor(photo).width(600).url()}
                        alt={`${item.title} photo ${index + 1}`}
                        width={600}
                        height={400}
                        className="h-24 w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
              <Link
                href={`/organizations/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
                className="mt-6 inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-400/25"
              >
                Open {item.title} page
              </Link>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
