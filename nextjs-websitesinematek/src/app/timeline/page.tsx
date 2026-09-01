import Image from "next/image";
import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { getTimelineEntries } from "@/sanity/queries";
import { getFilmsByIds } from "@/lib/supabase/films";
import { getPostersByIds } from "@/lib/supabase/posters";
import { PortableText } from "@portabletext/react";

export default async function TimelinePage() {
    const entries = await getTimelineEntries();

    // Films
    const filmIds = entries
        .filter(
            (entry: any) =>
                entry.type === "film" && entry.filmId
        )
        .map((entry: any) => entry.filmId);

    const films = await getFilmsByIds(filmIds);

    const filmMap = new Map(
        films.map((film) => [film.no, film])
    );

    // Posters
    const posterIds = entries
        .filter(
            (entry: any) =>
                entry.type === "poster" &&
                entry.poster?.supabaseId
        )
        .map((entry: any) => entry.poster.supabaseId);

    const posters = await getPostersByIds(posterIds);

    const posterMap = new Map(
        posters.map((poster) => [poster.id, poster])
    );

    // Sort timeline chronologically
    const sortedEntries = [...entries].sort(
        (a: any, b: any) =>
            new Date(a.date).getTime() -
            new Date(b.date).getTime()
    );

    return (
        <SiteShell>
            <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-semibold text-stone-900">
                    Sejarah Perfilman
                </h1>

                <div className="mt-24 overflow-x-auto overflow-y-visible pb-64 pt-64">
                    <div className="relative min-w-max px-16">

                        {/* Timeline line */}
                        <div className="absolute left-0 right-0 top-1/2 h-px bg-stone-300" />

                        <div className="flex items-center gap-16">
                            {sortedEntries.map(
                                (entry: any, index: number) => {
                                    const film =
                                        entry.type === "film"
                                            ? filmMap.get(entry.filmId)
                                            : null;

                                    const poster =
                                        entry.type === "poster"
                                            ? posterMap.get(
                                                entry.poster?.supabaseId
                                            )
                                            : null;

                                    const isAbove = index % 2 === 0;

                                    return (
                                        <div
                                            key={entry._id}
                                            className="relative w-80 shrink-0"
                                        >
                                            {/* Card */}
                                            <div
                                                className={`absolute left-0 right-0 ${isAbove
                                                    ? "bottom-[calc(50%+2rem)]"
                                                    : "top-[calc(50%+2rem)]"
                                                    }`}
                                            >
                                                <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">

                                                    {/* ARTICLE */}
                                                    {entry.type ===
                                                        "article" &&
                                                        entry.article ? (
                                                        <>
                                                            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                                Artikel
                                                            </p>

                                                            <p className="mt-2 text-sm text-amber-800">
                                                                {new Date(
                                                                    entry.date
                                                                ).toLocaleDateString(
                                                                    "id-ID",
                                                                    {
                                                                        day: "numeric",
                                                                        month: "long",
                                                                        year: "numeric",
                                                                    }
                                                                )}
                                                            </p>

                                                            <h2 className="mt-3 text-xl font-semibold text-stone-900">
                                                                <Link
                                                                    href={`/articles/${entry.article.title
                                                                        .toLowerCase()
                                                                        .replace(
                                                                            /[^a-z0-9]+/g,
                                                                            "-"
                                                                        )
                                                                        .replace(
                                                                            /(^-|-$)/g,
                                                                            ""
                                                                        )}`}
                                                                    className="hover:text-amber-800"
                                                                >
                                                                    {
                                                                        entry
                                                                            .article
                                                                            .title
                                                                    }
                                                                </Link>
                                                            </h2>

                                                            {entry.article
                                                                .summary ? (
                                                                <p className="mt-3 line-clamp-3 text-sm text-stone-600">
                                                                    {
                                                                        entry
                                                                            .article
                                                                            .summary
                                                                    }
                                                                </p>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    {/* FILM */}
                                                    {entry.type === "film" &&
                                                        film ? (
                                                        <>
                                                            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                                Film
                                                            </p>

                                                            <p className="mt-2 text-sm text-amber-800">
                                                                {new Date(
                                                                    entry.date
                                                                ).toLocaleDateString(
                                                                    "id-ID",
                                                                    {
                                                                        day: "numeric",
                                                                        month: "long",
                                                                        year: "numeric",
                                                                    }
                                                                )}
                                                            </p>

                                                            <h2 className="mt-3 text-xl font-semibold text-stone-900">
                                                                <a
                                                                    href={`https://website-search-film.vercel.app/films/${film.no}`}
                                                                    className="hover:text-amber-800"
                                                                >
                                                                    {film.JUDUL_FILM}
                                                                </a>
                                                            </h2>

                                                            <p className="mt-2 text-sm text-stone-600">
                                                                {
                                                                    film.TAHUN_PRODUKSI
                                                                }{" "}
                                                                ·{" "}
                                                                {
                                                                    film.PRODUKSI
                                                                }
                                                            </p>

                                                            {entry.description ? (
                                                                <div className="mt-3 line-clamp-3 text-sm text-stone-600">
                                                                    <PortableText value={entry.description} />
                                                                </div>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    {/* POSTER */}
                                                    {entry.type ===
                                                        "poster" &&
                                                        poster ? (
                                                        <>
                                                            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                                Poster
                                                            </p>

                                                            <p className="mt-2 text-sm text-amber-800">
                                                                {new Date(
                                                                    entry.date
                                                                ).toLocaleDateString(
                                                                    "id-ID",
                                                                    {
                                                                        day: "numeric",
                                                                        month: "long",
                                                                        year: "numeric",
                                                                    }
                                                                )}
                                                            </p>

                                                            <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                                                                <Image
                                                                    src={poster.image_path}
                                                                    alt={poster.title || "Film poster"}
                                                                    width={500}
                                                                    height={700}
                                                                    className="h-72 w-full object-contain"
                                                                />
                                                            </div>

                                                            <h2 className="mt-4 text-xl font-semibold text-stone-900">
                                                                <Link
                                                                    href={`/posters/${poster.id}`}
                                                                    className="hover:text-amber-800"
                                                                >
                                                                    {poster.title}
                                                                </Link>
                                                            </h2>

                                                            {entry.poster?.description ? (
                                                                <div className="mt-3 line-clamp-4 text-sm text-stone-600">
                                                                    <PortableText value={entry.poster.description} />
                                                                </div>
                                                            ) : null}
                                                        </>
                                                    ) : null}
                                                </article>
                                            </div>

                                            {/* Connector */}
                                            <div
                                                className={`absolute left-1/2 w-px -translate-x-1/2 bg-stone-300 ${isAbove
                                                    ? "bottom-1/2 h-8"
                                                    : "top-1/2 h-8"
                                                    }`}
                                            />

                                            {/* Timeline marker */}
                                            <div className="absolute left-1/2 top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-amber-800" />

                                            {/* Year */}
                                            <div className="flex h-[520px] items-center justify-center">
                                                <span className="relative z-10 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700">
                                                    {new Date(
                                                        entry.date
                                                    ).getFullYear()}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </SiteShell>
    );
}