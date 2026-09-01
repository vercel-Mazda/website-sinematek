import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteShell } from "@/components/site-shell";
import { getPostersByIds } from "@/lib/supabase/posters";
import { getPosterBySupabaseId } from "@/sanity/queries";
import { PortableText } from "@portabletext/react";

export default async function PosterDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const posterId = Number(id);

    if (!Number.isInteger(posterId)) {
        notFound();
    }

    const posters = await getPostersByIds([posterId]);
    const poster = posters[0];

    if (!poster) {
        notFound();
    }

    const sanityPoster = await getPosterBySupabaseId(posterId);

    return (
        <SiteShell>
            <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <Link
                    href="/timeline"
                    className="text-sm text-amber-800 hover:text-amber-950"
                >
                    ← Kembali ke Timeline
                </Link>

                <article className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl">
                    <div className="grid gap-8 p-6 md:grid-cols-[minmax(280px,420px)_1fr] md:p-10">

                        <div className="overflow-hidden rounded-2xl bg-stone-100">
                            <Image
                                src={poster.image_path}
                                alt={poster.title}
                                width={700}
                                height={1000}
                                className="h-auto w-full object-contain"
                            />
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                                Poster
                            </p>

                            <h1 className="mt-3 text-4xl font-semibold text-stone-900">
                                {poster.title}
                            </h1>

                            {sanityPoster?.description ? (
                                <div className="prose prose-stone mt-8 max-w-none">
                                    <PortableText value={sanityPoster.description} />
                                </div>
                            ) : (
                                <p className="mt-8 text-stone-500">
                                    Belum ada deskripsi.
                                </p>
                            )}
                        </div>
                    </div>
                </article>
            </main>
        </SiteShell>
    );
}