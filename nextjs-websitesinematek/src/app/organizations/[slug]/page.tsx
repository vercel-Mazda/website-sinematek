import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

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

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default async function OrganizationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const organizations = await client.fetch<any[]>(ORGANIZATIONS_QUERY, {}, { next: { revalidate: 0 } })
  const item = organizations.find((entry) => slugify(entry.title) === slug)

  if (!item) {
    notFound()
  }

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/organizations" className="text-sm text-cyan-100 hover:text-white">← Back to Organizations</Link>
        <article className="rounded-3xl border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md">
          {item.heroImage ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(item.heroImage).width(1200).url()}
                alt={item.title}
                width={1200}
                height={700}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">{item.category}</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">{item.summary}</p>
          {getPortableText(item.description) ? (
            <p className="mt-4 max-w-3xl text-slate-200">{getPortableText(item.description)}</p>
          ) : null}
          {item.gallery?.length ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {item.gallery.map((photo: any, index: number) => (
                <div key={`${item._id}-${index}`} className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                  <Image
                    src={urlFor(photo).width(1200).url()}
                    alt={`${item.title} photo ${index + 1}`}
                    width={1200}
                    height={700}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </article>
      </section>
    </SiteShell>
  )
}
