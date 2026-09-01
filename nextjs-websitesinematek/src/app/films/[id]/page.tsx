/**
 * Film Detail Page
 * Dynamic route: /films/[id]
 */

import { PortableText } from "@portabletext/react";
import { getFilmById } from "@/lib/supabase/films";
import {
    getPosterByFilmId,
} from "@/lib/supabase/posters";
import { getPosterBySupabaseId } from "@/sanity/queries";

interface FilmPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function FilmPage({ params }: FilmPageProps) {
    const { id } = await params;
    const filmId = Number(id);

    if (Number.isNaN(filmId)) {
        return <p>Invalid film ID.</p>;
    }

    const film = await getFilmById(filmId);

    if (!film) {
        return <p>Film not found.</p>;
    }

    if (film.no === undefined) {
        return <p>Invalid film ID.</p>;
    }

    // Get poster from Supabase
    const posterData = await getPosterByFilmId(film.no);

    // Get poster description from Sanity
    const sanityPoster = posterData
        ? await getPosterBySupabaseId(posterData.id)
        : null;

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black px-4 py-8">
            <div className="max-w-6xl mx-auto">

                {/* Back */}
                <a
                    href="/"
                    className="inline-block mb-6 text-blue-500 hover:text-blue-600"
                >
                    ← Back to Search
                </a>

                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                    {film.JUDUL_FILM}
                </h1>

                {/* Metadata + Poster */}
                <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                        {/* Metadata */}
                        <div className="space-y-4 text-gray-900 dark:text-white">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    ID
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.no}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Production
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.PRODUKSI}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Production Year
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.TAHUN_PRODUKSI}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Country
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.NEGARA}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Language
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.BAHASA}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Color
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.WARNA}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Film Type
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.JENIS_FILM}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Reel Size
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.UKURAN_REEL_MM}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Running Time
                                </p>
                                <p className="text-lg font-semibold">
                                    {film.MASA_PUTAR_S}
                                </p>
                            </div>
                        </div>

                        {/* Poster */}
                        {posterData?.image_path && (
                            <div className="flex justify-center">
                                <img
                                    src={posterData.image_path}
                                    alt={
                                        posterData.title ||
                                        film.JUDUL_FILM
                                    }
                                    className="w-full max-w-[500px] h-auto object-contain"
                                />
                            </div>
                        )}

                    </div>
                </section>

                {/* Synopsis */}
                {film.Sinopsis && (
                    <section className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                            Synopsis
                        </h2>

                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            {film.Sinopsis}
                        </p>
                    </section>
                )}

                {/* Poster Description */}
                {sanityPoster?.description && (
                    <section className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                            Poster Description
                        </h2>

                        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                            <PortableText
                                value={sanityPoster.description}
                            />
                        </div>
                    </section>
                )}

            </div>
        </main>
    );
}