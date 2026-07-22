import { SiteShell } from '@/components/site-shell'
import { client } from '@/sanity/client'
import { CONTACT_QUERY } from '@/lib/queries'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ContactPage() {
  const contact = await client.fetch<any>(CONTACT_QUERY, {}, { next: { revalidate: 0 } })

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Kontak</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Hubungi Kami</h1>
          <p className="text-lg text-slate-200">
            Jika Anda memiliki pertanyaan, ingin berkolaborasi, atau membutuhkan informasi lebih lanjut, jangan ragu untuk menghubungi kami melalui email, telepon, atau kunjungi alamat kami. Kami selalu siap untuk mendengar dari Anda dan membantu dengan segala kebutuhan terkait sinema Indonesia.
          </p>
        </div>

        <div className="rounded-[32px] border border-stone-200/80 bg-white/90 p-8 shadow-[0_18px_40px_rgba(120,90,60,0.10)] backdrop-blur-md sm:p-10">
          <div className="space-y-6 border-stone-200 pt-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Email</p>
              <p className="mt-1 text-lg text-stone-900">{contact?.email ?? 'Belum tersedia'}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Telepon</p>
              <p className="mt-1 text-lg text-stone-900">{contact?.phone ?? 'Belum tersedia'}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-800">Alamat</p>
              <p className="mt-1 text-lg text-stone-900">{contact?.address ?? 'Belum tersedia'}</p>
            </div>
          </div>

          {!contact ? (
            <p className="mt-6 text-slate-200">
              Tidak ada data kontak dalam Sanity. Buka Sanity Studio dan tambahkan dokumen Kontak.
            </p>
          ) : null}
        </div>
      </section>
    </SiteShell>
  )
}