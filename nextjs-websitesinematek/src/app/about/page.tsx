import Image from 'next/image'

import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { urlFor } from '@/lib/sanityImage'

const ABOUT_QUERY = `*[_type == "about"][0]{title, heroImage, body}`

function toPlainText(blocks: any[] = []) {
  return blocks
    .filter((block) => block._type === 'block' && Array.isArray(block.children))
    .map((block) => block.children.map((child: any) => child.text ?? '').join(''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function renderBlockText(block: any) {
  return block.children
    ?.map((child: any) => child.text ?? '')
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function AboutPage() {
  const about = await client.fetch<any>(ABOUT_QUERY, {}, { next: { revalidate: 0 } })
  const bodyText = toPlainText(about?.body)

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">About</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">{about?.title ?? 'About Sinematek'}</h1>
          <p className="text-lg text-slate-200">This page is now driven by the Sanity About document instead of the old landing-page placeholder.</p>
        </div>

        {about?.heroImage ? (
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/6 shadow-2xl shadow-black/30 backdrop-blur-md">
            <Image
              src={urlFor(about.heroImage).width(1200).url()}
              alt={about?.title ?? 'About image'}
              width={1200}
              height={700}
              className="h-auto w-full object-cover"
            />
          </div>
        ) : null}

        <article className="rounded-[32px] border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-100">Sanity-managed content</p>

          {about?.body?.length ? (
            <div className="mt-6 space-y-6 text-slate-100">
              {about.body.map((item: any, index: number) => {
                if (item._type === 'image') {
                  return (
                    <figure key={`about-image-${index}`} className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                      <Image
                        src={urlFor(item).width(1200).url()}
                        alt="About image"
                        width={1200}
                        height={800}
                        className="h-auto w-full object-cover"
                      />
                    </figure>
                  )
                }

                if (item._type === 'block') {
                  const text = renderBlockText(item)
                  if (!text) return null

                  return (
                    <p key={`about-block-${index}`} className="text-base leading-7 text-slate-100 sm:text-lg">
                      {text}
                    </p>
                  )
                }

                return null
              })}
            </div>
          ) : (
            <p className="mt-4 text-slate-100 whitespace-pre-wrap">{bodyText || 'No about content has been added to the Sanity dataset yet.'}</p>
          )}
        </article>
      </section>
    </SiteShell>
  )
}
