import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ORGANIZATIONS_QUERY = `*[_type == "organization" && slug.current == $slug][0]{_id, title, heroImage, gallery, category, summary, description}`

function getPortableText(blocks: any[] = []) {
  return blocks
    .flatMap((block: any) => block.children ?? [])
    .map((child: any) => child.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export default async function OrganizationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await client.fetch<any>(ORGANIZATIONS_QUERY, { slug }, { next: { revalidate: 0 } })

  if (!item) {
    notFound()
  }

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <Link href="/organizations" className="text-sm font-medium text-cyan-200 transition-colors hover:text-white">
            ← Kembali ke Organisasi
          </Link>
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-8">
          {/* Main Organization Hero Image */}
          {item.heroImage ? (
            <div className="mb-6 overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <Image
                src={urlFor(item.heroImage).width(1200).url()}
                alt={item.title}
                width={1200}
                height={700}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          ) : null}

          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">{item.category}</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{item.title}</h1>
          
          <p className="mt-4 max-w-3xl text-lg text-slate-200">{item.summary}</p>
          
          {getPortableText(item.description) ? (
            <p className="mt-4 max-w-3xl text-slate-200 leading-relaxed">{getPortableText(item.description)}</p>
          ) : null}

          {/* Sub-Pictures / Child Gallery Grid Section */}
          {item.gallery?.length ? (
            <div className="mt-10 border-t border-white/10 pt-8">
              <h2 className="mb-4 text-xl font-semibold text-white tracking-wide">Galeri Foto Kegiatan</h2>
              
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {item.gallery.map((photo: any, index: number) => (
                  <div 
                    key={`${item._id}-${index}`} 
                    className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black/20 shadow-md"
                  >
                    <Image
                      src={urlFor(photo).width(600).url()}
                      alt={`${item.title} sub-picture ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </section>
    </SiteShell>
  )
}