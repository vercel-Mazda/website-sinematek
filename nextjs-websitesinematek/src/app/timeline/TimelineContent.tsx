"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PortableText } from "@portabletext/react";

import TimelineFilter from "./TimelineFilter";

interface TimelineContentProps {
    entries: any[];
    films: any[];
    posters: any[];
}

export default function TimelineContent({
    entries,
    films,
    posters,
}: TimelineContentProps) {
    const [activeFilter, setActiveFilter] = useState("all");
    const [activeYear, setActiveYear] = useState("all");
    const [jumpYear, setJumpYear] = useState("all");
    const [activeDecade, setActiveDecade] = useState<number | null>(null);

    const timelineRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const timelineContainerRef = useRef<HTMLDivElement | null>(null);

    const years = useMemo(() => {
        return Array.from(
            new Set(
                entries.map((entry) =>
                    new Date(entry.date).getFullYear()
                )
            )
        ).sort((a, b) => a - b);
    }, [entries]);
    useEffect(() => {
        const container = timelineContainerRef.current;

        if (!container || entries.length === 0) {
            return;
        }

        const updateActiveDecade = () => {
            const containerRect = container.getBoundingClientRect();

            let closestEntry: any = null;
            let closestDistance = Infinity;

            for (const entry of entries) {
                const element = timelineRefs.current[entry._id];

                if (!element) {
                    continue;
                }

                const rect = element.getBoundingClientRect();

                // Distance from the left edge of the visible timeline
                const distance = Math.abs(
                    rect.left - containerRect.left
                );

                if (rect.left <= containerRect.left + 100) {
                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestEntry = entry;
                    }
                }
            }

            if (closestEntry) {
                const year = new Date(
                    closestEntry.date
                ).getFullYear();

                setActiveDecade(Math.floor(year / 10) * 10);
            }
        };

        updateActiveDecade();

        container.addEventListener(
            "scroll",
            updateActiveDecade,
            { passive: true }
        );

        return () => {
            container.removeEventListener(
                "scroll",
                updateActiveDecade
            );
        };
    }, [entries]);

    const filmMap = new Map(
        films.map((film) => [film.no, film])
    );

    const posterMap = new Map(
        posters.map((poster) => [poster.id, poster])
    );

    const matchesFilter = (entry: any) => {
        const matchesType =
            activeFilter === "all" ||
            entry.type === activeFilter;

        const matchesYear =
            activeYear === "all" ||
            new Date(entry.date).getFullYear().toString() ===
            activeYear;

        return matchesType && matchesYear;
    };

    const renderPortableText = (value: any) => {
        if (typeof value === "string") {
            return value.trim() ? <p>{value}</p> : null;
        }

        if (!Array.isArray(value) || value.length === 0) {
            return null;
        }

        return <PortableText value={value} />;
    };

    return (
        <>
            {/* Filter */}
            <div className="mb-8">
                <TimelineFilter
                    activeFilter={activeFilter}
                    onFilterChange={(filter) => {
                        setActiveFilter(filter);
                        setJumpYear("all");
                    }}
                />
            </div>
            <div className="mb-8">
                <label
                    htmlFor="timeline-year"
                    className="mr-3 text-sm font-medium text-stone-700"
                >
                    Year:
                </label>

                <select
                    id="timeline-year"
                    value={activeYear}
                    onChange={(event) => {
                        setActiveYear(event.target.value);
                        setJumpYear("all");
                    }}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 outline-none focus:border-amber-800"
                >
                    <option value="all">All Years</option>

                    {years.map((year) => (
                        <option key={year} value={year}>
                            {year}
                        </option>
                    ))}
                </select>
            </div>
            <div className="mb-8">
                <label
                    htmlFor="timeline-jump-year"
                    className="mr-3 text-sm font-medium text-stone-700"
                >
                    Jump to:
                </label>

                <select
                    id="timeline-jump-year"
                    value={jumpYear}
                    onChange={(event) => {
                        const year = event.target.value;

                        setJumpYear(year);

                        if (year === "all") {
                            return;
                        }

                        // Jumping to a year should show the whole timeline
                        setActiveYear("all");

                        const entry = entries.find(
                            (entry) =>
                                new Date(entry.date)
                                    .getFullYear()
                                    .toString() === year
                        );

                        if (entry) {
                            timelineRefs.current[entry._id]?.scrollIntoView({
                                behavior: "smooth",
                                block: "nearest",
                                inline: "center",
                            });
                        }
                    }}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700 outline-none focus:border-amber-800"
                >
                    <option value="all">Select a year</option>

                    {years.map((year) => (
                        <option key={year} value={year}>
                            {year}
                        </option>
                    ))}
                </select>
            </div>

            {/* Sticky decade */}
            {activeDecade !== null && (
                <div className="sticky top-4 z-30 mb-4 flex justify-center">
                    <span className="rounded-full border border-stone-200 bg-white/95 px-5 py-2 text-sm font-semibold tracking-wide text-stone-700 shadow-sm backdrop-blur">
                        {activeDecade}s
                    </span>
                </div>
            )}

            {/* Mobile Timeline */}
            <div className="mt-12 block md:hidden">
                <div className="relative">
                    {/* Vertical timeline line */}
                    <div className="absolute left-[9px] top-0 bottom-0 w-px bg-stone-300" />

                    <div className="space-y-8">
                        {entries.map((entry: any, index: number) => {
                            const isVisible = matchesFilter(entry);

                            if (!isVisible) {
                                return null;
                            }

                            const year = new Date(entry.date).getFullYear();
                            const previousVisibleEntry = entries
                                .slice(0, index)
                                .reverse()
                                .find((item) => matchesFilter(item));

                            const previousYear = previousVisibleEntry
                                ? new Date(previousVisibleEntry.date).getFullYear()
                                : null;

                            const decade = Math.floor(year / 10) * 10;
                            const previousDecade =
                                previousYear !== null
                                    ? Math.floor(previousYear / 10) * 10
                                    : null;

                            const isNewDecade =
                                previousVisibleEntry === undefined ||
                                decade !== previousDecade;

                            return (
                                <div key={entry._id}>
                                    {isNewDecade && (
                                        <div className="mb-5 mt-8 pl-8">
                                            <span className="text-lg font-semibold text-stone-700">
                                                {decade}s
                                            </span>
                                        </div>
                                    )}

                                    <div className="relative pl-8">
                                        <div className="absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-white bg-amber-800 shadow-sm" />

                                        <p className="text-sm font-semibold text-amber-800">
                                            {new Date(entry.date).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>

                                        <article className="mt-2 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                                            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                {entry.type}
                                            </p>

                                            {entry.type === "article" && entry.article && (
                                                <>
                                                    <h2 className="mt-2 text-lg font-semibold text-stone-900">
                                                        <Link
                                                            href={`/articles/${entry.article.title
                                                                .toLowerCase()
                                                                .replace(/[^a-z0-9]+/g, "-")
                                                                .replace(/(^-|-$)/g, "")}`}
                                                            className="hover:text-amber-800"
                                                        >
                                                            {entry.article.title}
                                                        </Link>
                                                    </h2>

                                                    {entry.article.summary && (
                                                        <p className="mt-2 text-sm text-stone-600">
                                                            {entry.article.summary}
                                                        </p>
                                                    )}
                                                </>
                                            )}

                                            {entry.type === "film" && filmMap.get(entry.filmId) && (
                                                <>
                                                    <h2 className="mt-2 text-lg font-semibold text-stone-900">
                                                        <a
                                                            href={`https://website-search-film.vercel.app/films/${entry.filmId}`}
                                                            className="hover:text-amber-800"
                                                        >
                                                            {filmMap.get(entry.filmId).JUDUL_FILM}
                                                        </a>
                                                    </h2>

                                                    <p className="mt-2 text-sm text-stone-600">
                                                        {filmMap.get(entry.filmId).TAHUN_PRODUKSI}{" · "}
                                                        {filmMap.get(entry.filmId).PRODUKSI}
                                                    </p>
                                                </>
                                            )}

                                            {entry.type === "poster" &&
                                                posterMap.get(entry.poster?.supabaseId) && (
                                                    <>
                                                        <div className="mt-3 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                                                            <Image
                                                                src={posterMap.get(entry.poster.supabaseId).image_path}
                                                                alt={posterMap.get(entry.poster.supabaseId).title || "Film poster"}
                                                                width={500}
                                                                height={700}
                                                                className="h-64 w-full object-contain"
                                                            />
                                                        </div>

                                                        <h2 className="mt-3 text-lg font-semibold text-stone-900">
                                                            <Link
                                                                href={`/posters/${entry.poster.supabaseId}`}
                                                                className="hover:text-amber-800"
                                                            >
                                                                {posterMap.get(entry.poster.supabaseId).title}
                                                            </Link>
                                                        </h2>
                                                    </>
                                                )}

                                            {entry.type === "person" && entry.personName && (
                                                <h2 className="mt-2 text-lg font-semibold text-stone-900">
                                                    <a
                                                        href={`https://website-search-film.vercel.app/people/${encodeURIComponent(
                                                            entry.personName
                                                        )}`}
                                                        className="hover:text-amber-800"
                                                    >
                                                        {entry.personName}
                                                    </a>
                                                </h2>
                                            )}

                                            {entry.description && (
                                                <div className="mt-3 text-sm leading-relaxed text-stone-600">
                                                    {renderPortableText(entry.description)}
                                                </div>
                                            )}
                                        </article>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Desktop Timeline */}
            <div className="hidden md:block">
                <div
                    ref={timelineContainerRef}
                    className="relative mt-24 overflow-x-auto overflow-y-visible pb-64 pt-64"
                >
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-stone-300" />

                    <div className="flex items-center gap-16">
                        {entries.map((entry: any, index: number) => {
                            const film =
                                entry.type === "film" ? filmMap.get(entry.filmId) : null;

                            const poster =
                                entry.type === "poster"
                                    ? posterMap.get(entry.poster?.supabaseId)
                                    : null;

                            const isAbove = index % 2 === 0;
                            const isVisible = matchesFilter(entry);
                            const year = new Date(entry.date).getFullYear();
                            const decade = Math.floor(year / 10) * 10;

                            const previousYear =
                                index > 0
                                    ? new Date(entries[index - 1].date).getFullYear()
                                    : null;

                            const previousDecade =
                                previousYear !== null
                                    ? Math.floor(previousYear / 10) * 10
                                    : null;

                            const isNewDecade = index === 0 || decade !== previousDecade;

                            return (
                                <div
                                    key={entry._id}
                                    ref={(element) => {
                                        timelineRefs.current[entry._id] = element;
                                    }}
                                    className="relative w-80 shrink-0"
                                >
                                    {isNewDecade && (
                                        <div className="absolute left-0 right-0 -top-16 text-center">
                                            <span className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-semibold tracking-wide text-stone-600">
                                                {decade}s
                                            </span>
                                        </div>
                                    )}

                                    <div
                                        className={`absolute left-0 right-0 ${isAbove
                                            ? "bottom-[calc(50%+2rem)]"
                                            : "top-[calc(50%+2rem)]"
                                            } ${isVisible
                                                ? "visible"
                                                : "invisible pointer-events-none"
                                            }`}
                                    >
                                        <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">
                                            {entry.type === "article" && entry.article ? (
                                                <>
                                                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                        Artikel
                                                    </p>

                                                    <p className="mt-2 text-sm text-amber-800">
                                                        {new Date(entry.date).toLocaleDateString("id-ID", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </p>

                                                    <h2 className="mt-3 text-xl font-semibold text-stone-900">
                                                        <Link
                                                            href={`/articles/${entry.article.title
                                                                .toLowerCase()
                                                                .replace(/[^a-z0-9]+/g, "-")
                                                                .replace(/(^-|-$)/g, "")}`}
                                                            className="hover:text-amber-800"
                                                        >
                                                            {entry.article.title}
                                                        </Link>
                                                    </h2>

                                                    {entry.article.summary ? (
                                                        <p className="mt-3 line-clamp-3 text-sm text-stone-600">
                                                            {entry.article.summary}
                                                        </p>
                                                    ) : null}
                                                </>
                                            ) : null}

                                            {entry.type === "film" && film ? (
                                                <>
                                                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                        Film
                                                    </p>

                                                    <p className="mt-2 text-sm text-amber-800">
                                                        {new Date(entry.date).toLocaleDateString("id-ID", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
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
                                                        {film.TAHUN_PRODUKSI}{" · "}
                                                        {film.PRODUKSI}
                                                    </p>

                                                    {entry.description ? (
                                                        <div className="mt-3 line-clamp-3 text-sm text-stone-600">
                                                            {renderPortableText(entry.description)}
                                                        </div>
                                                    ) : null}
                                                </>
                                            ) : null}

                                            {entry.type === "poster" && poster ? (
                                                <>
                                                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                        Poster
                                                    </p>

                                                    <p className="mt-2 text-sm text-amber-800">
                                                        {new Date(entry.date).toLocaleDateString("id-ID", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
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
                                                            {renderPortableText(entry.poster.description)}
                                                        </div>
                                                    ) : null}
                                                </>
                                            ) : null}

                                            {entry.type === "person" && entry.personName ? (
                                                <>
                                                    <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                                                        Person
                                                    </p>

                                                    <p className="mt-2 text-sm text-amber-800">
                                                        {new Date(entry.date).toLocaleDateString("id-ID", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </p>

                                                    <h2 className="mt-3 text-xl font-semibold text-stone-900">
                                                        <a
                                                            href={`https://website-search-film.vercel.app/people/${encodeURIComponent(
                                                                entry.personName
                                                            )}`}
                                                            className="hover:text-amber-800"
                                                        >
                                                            {entry.personName}
                                                        </a>
                                                    </h2>

                                                    {entry.description ? (
                                                        <p className="mt-3 line-clamp-4 text-sm text-stone-600">
                                                            {entry.description}
                                                        </p>
                                                    ) : null}
                                                </>
                                            ) : null}
                                        </article>
                                    </div>

                                    {isVisible && (
                                        <div
                                            className={`absolute left-1/2 w-px -translate-x-1/2 bg-stone-300 ${isAbove ? "bottom-1/2 h-8" : "top-1/2 h-8"
                                                }`}
                                        />
                                    )}

                                    {isVisible && (
                                        <div className="absolute left-1/2 top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-amber-800" />
                                    )}

                                    {isVisible && (
                                        <div className="flex h-[520px] items-center justify-center">
                                            <span className="relative z-10 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700">
                                                {new Date(entry.date).getFullYear()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
}