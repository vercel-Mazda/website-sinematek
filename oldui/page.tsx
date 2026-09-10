import Image from "next/image";
import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { getTimelineEntries } from "@/sanity/queries";
import { getFilmsByIds } from "@/lib/supabase/films";
import { getPostersByIds } from "@/lib/supabase/posters";
import { PortableText } from "@portabletext/react";
import TimelineContent from "./TimelineContent";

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

                <TimelineContent
                    entries={sortedEntries}
                    films={films}
                    posters={posters}
                />
            </main>
        </SiteShell>
    );
}