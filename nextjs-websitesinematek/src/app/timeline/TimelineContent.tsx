"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { PortableText } from "@portabletext/react";

import TimelineFilter from "./TimelineFilter";

interface TimelineContentProps {
    entries: any[];
    films: any[];
    posters: any[];
}

// Purely presentational metadata used to give each entry type a
// distinct, consistent visual identity across mobile and desktop.
// Does not affect filtering, routing, or data shape.
const TYPE_META: Record<
    string,
    { label: string; pill: string; dot: string; text: string }
> = {
    article: {
        label: "Artikel",
        pill: "border-stone-300 bg-stone-100 text-stone-700",
        dot: "bg-stone-600",
        text: "text-stone-700",
    },
    film: {
        label: "Film",
        pill: "border-amber-300 bg-amber-50 text-amber-800",
        dot: "bg-amber-700",
        text: "text-amber-800",
    },
    poster: {
        label: "Poster",
        pill: "border-rose-300 bg-rose-50 text-rose-800",
        dot: "bg-rose-700",
        text: "text-rose-800",
    },
    person: {
        label: "Tokoh",
        pill: "border-teal-300 bg-teal-50 text-teal-800",
        dot: "bg-teal-700",
        text: "text-teal-800",
    },
};

const DEFAULT_TYPE_META = {
    label: "Arsip",
    pill: "border-stone-300 bg-stone-100 text-stone-700",
    dot: "bg-stone-600",
    text: "text-stone-700",
};

const getTypeMeta = (type: string) => TYPE_META[type] ?? DEFAULT_TYPE_META;

const FOCUS_RING =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-sm";

// Flattens a plain string or a Portable Text block array into plain
// text, for search matching only. Rendering still goes through
// renderPortableText / PortableText further down, unchanged.
function extractPlainText(value: any): string {
    if (!value) {
        return "";
    }

    if (typeof value === "string") {
        return value;
    }

    if (Array.isArray(value)) {
        return value
            .map((block) =>
                Array.isArray(block?.children)
                    ? block.children.map((child: any) => child?.text ?? "").join("")
                    : ""
            )
            .join(" ");
    }

    return "";
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50/60 px-6 py-16 text-center">
            <p className="font-serif text-lg text-stone-600">{message}</p>
            <p className="mt-2 text-sm text-stone-400">
                Coba ubah filter, tahun, atau kata kunci pencarian.
            </p>
        </div>
    );
}

function DetailsLink({
    href,
    isInternal,
    accentClass,
}: {
    href: string;
    isInternal: boolean;
    accentClass: string;
}) {
    const className = `mt-4 inline-flex w-fit items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] transition hover:gap-1.5 ${accentClass} ${FOCUS_RING}`;

    if (isInternal) {
        return (
            <Link href={href} className={className}>
                View details
                <span aria-hidden="true">→</span>
            </Link>
        );
    }

    return (
        <a href={href} className={className}>
            View details
            <span aria-hidden="true">→</span>
        </a>
    );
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
    const [searchQuery, setSearchQuery] = useState("");

    const timelineRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const timelineContainerRef = useRef<HTMLDivElement | null>(null);
    const pendingScrollRestore = useRef<number | null>(null);

    const years = useMemo(() => {
        return Array.from(
            new Set(
                entries.map((entry) =>
                    new Date(entry.date).getFullYear()
                )
            )
        ).sort((a, b) => a - b);
    }, [entries]);

    const decades = useMemo(() => {
        return Array.from(
            new Set(years.map((year) => Math.floor(year / 10) * 10))
        ).sort((a, b) => a - b);
    }, [years]);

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

    // Restores the page's scroll position after a filter / year /
    // search change reshapes the list (most noticeable on mobile,
    // where filtered-out entries are removed from the DOM). Explicit
    // "jump to year/decade" navigation intentionally skips this by
    // never populating pendingScrollRestore.
    useLayoutEffect(() => {
        if (pendingScrollRestore.current !== null) {
            const target = pendingScrollRestore.current;
            pendingScrollRestore.current = null;
            window.scrollTo({ top: target, left: window.scrollX, behavior: "auto" });
        }
    }, [activeFilter, activeYear, searchQuery]);

    const captureScrollForRestore = () => {
        pendingScrollRestore.current = window.scrollY;
    };

    const filmMap = new Map(
        films.map((film) => [film.no, film])
    );

    const posterMap = new Map(
        posters.map((poster) => [poster.id, poster])
    );

    const matchesSearch = (entry: any) => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) {
            return true;
        }

        const film = entry.type === "film" ? filmMap.get(entry.filmId) : null;
        const poster =
            entry.type === "poster"
                ? posterMap.get(entry.poster?.supabaseId)
                : null;

        const haystack = [
            entry.type === "article" ? entry.article?.title : null,
            entry.type === "article" ? extractPlainText(entry.article?.summary) : null,
            film?.JUDUL_FILM,
            film?.PRODUKSI,
            poster?.title,
            extractPlainText(entry.poster?.description),
            entry.type === "person" ? entry.personName : null,
            extractPlainText(entry.description),
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        return haystack.includes(query);
    };

    const matchesFilter = (entry: any) => {
        const matchesType =
            activeFilter === "all" ||
            entry.type === activeFilter;

        const matchesYear =
            activeYear === "all" ||
            new Date(entry.date).getFullYear().toString() ===
            activeYear;

        return matchesType && matchesYear && matchesSearch(entry);
    };

    const hasVisibleEntries = entries.some(matchesFilter);

    const buildEmptyMessage = () => {
        const typeLabel = activeFilter !== "all" ? getTypeMeta(activeFilter).label : null;
        let message = typeLabel ? `No ${typeLabel} entries found` : "No entries found";

        const conditions: string[] = [];

        if (activeYear !== "all") {
            conditions.push(`for ${activeYear}`);
        }

        if (searchQuery.trim()) {
            conditions.push(`matching "${searchQuery.trim()}"`);
        }

        if (conditions.length > 0) {
            message += ` ${conditions.join(" ")}`;
        }

        return `${message}.`;
    };

    const jumpToDecade = (decade: number) => {
        setActiveYear("all");
        setJumpYear("all");

        const entry = entries.find(
            (item) => Math.floor(new Date(item.date).getFullYear() / 10) * 10 === decade
        );

        if (entry) {
            timelineRefs.current[entry._id]?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
            });
        }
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
            {/* Control panel: category filter, search, and year controls */}
            <div className="mb-6 rounded-2xl border border-stone-200 bg-stone-50/70 p-5 sm:p-6">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
                                Filter Kategori
                            </p>

                            <TimelineFilter
                                activeFilter={activeFilter}
                                onFilterChange={(filter) => {
                                    captureScrollForRestore();
                                    setActiveFilter(filter);
                                    setJumpYear("all");
                                }}
                            />
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="timeline-search"
                                    className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500"
                                >
                                    Cari
                                </label>

                                <input
                                    id="timeline-search"
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => {
                                        captureScrollForRestore();
                                        setSearchQuery(event.target.value);
                                    }}
                                    placeholder="Judul, tokoh, atau deskripsi..."
                                    className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-800 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 sm:w-56"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="timeline-year"
                                    className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500"
                                >
                                    Tahun
                                </label>

                                <select
                                    id="timeline-year"
                                    value={activeYear}
                                    onChange={(event) => {
                                        captureScrollForRestore();
                                        setActiveYear(event.target.value);
                                        setJumpYear("all");
                                    }}
                                    className="min-w-[9rem] rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-800 shadow-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                                >
                                    <option value="all">Semua Tahun</option>

                                    {years.map((year) => (
                                        <option key={year} value={year}>
                                            {year}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="timeline-jump-year"
                                    className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500"
                                >
                                    Lompat ke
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
                                    className="min-w-[9rem] rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-800 shadow-sm outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20"
                                >
                                    <option value="all">Pilih tahun</option>

                                    {years.map((year) => (
                                        <option key={year} value={year}>
                                            {year}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Compact decade navigation */}
                    {decades.length > 1 && (
                        <div>
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
                                Navigasi Dekade
                            </p>

                            <div
                                className="flex flex-wrap items-center gap-y-1 overflow-x-auto"
                                role="group"
                                aria-label="Loncat ke dekade"
                            >
                                {decades.map((decade, index) => (
                                    <span key={decade} className="flex shrink-0 items-center">
                                        {index > 0 && (
                                            <span className="mx-1 text-stone-300" aria-hidden="true">
                                                ·
                                            </span>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => jumpToDecade(decade)}
                                            className={`rounded-md px-2 py-1 text-sm font-medium tabular-nums transition ${FOCUS_RING} ${activeDecade === decade
                                                ? "bg-amber-800 text-white"
                                                : "text-stone-600 hover:bg-amber-50 hover:text-amber-800"
                                                }`}
                                        >
                                            {decade}s
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Sticky decade indicator */}
            {activeDecade !== null && (
                <div className="sticky top-4 z-30 mb-6 flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-800/30 bg-white/95 px-6 py-2 font-serif text-sm font-semibold uppercase tracking-[0.35em] text-amber-900 shadow-md backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-800" />
                        {activeDecade}s
                    </span>
                </div>
            )}

            {/* Mobile Timeline */}
            <div className="mt-6 block md:hidden">
                {hasVisibleEntries ? (
                    <div className="relative">
                        {/* Vertical timeline line */}
                        <div className="absolute left-[9px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-stone-300 to-transparent" />

                        <div className="space-y-7">
                            {entries.map((entry: any, index: number) => {
                                const isVisible = matchesFilter(entry);

                                if (!isVisible) {
                                    return null;
                                }

                                const meta = getTypeMeta(entry.type);
                                const film =
                                    entry.type === "film" ? filmMap.get(entry.filmId) : null;
                                const poster =
                                    entry.type === "poster"
                                        ? posterMap.get(entry.poster?.supabaseId)
                                        : null;

                                const articleHref =
                                    entry.type === "article" && entry.article
                                        ? `/articles/${entry.article.title
                                            .toLowerCase()
                                            .replace(/[^a-z0-9]+/g, "-")
                                            .replace(/(^-|-$)/g, "")}`
                                        : null;

                                const filmHref =
                                    entry.type === "film" && film
                                        ? `https://website-search-film.vercel.app/films/${entry.filmId}`
                                        : null;

                                const posterHref =
                                    entry.type === "poster" && entry.poster?.supabaseId
                                        ? `/posters/${entry.poster.supabaseId}`
                                        : null;

                                const personHref =
                                    entry.type === "person" && entry.personName
                                        ? `https://website-search-film.vercel.app/people/${encodeURIComponent(
                                            entry.personName
                                        )}`
                                        : null;

                                const detailsHref =
                                    articleHref ?? filmHref ?? posterHref ?? personHref;
                                const isInternalDetails =
                                    entry.type === "article" || entry.type === "poster";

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
                                            <div className="mb-4 mt-9 pl-8 first:mt-0">
                                                <span className="font-serif text-lg font-semibold tracking-wide text-stone-800">
                                                    {decade}s
                                                </span>
                                            </div>
                                        )}

                                        <div className="relative pl-8">
                                            <div
                                                className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-white shadow ring-1 ring-stone-300 ${meta.dot}`}
                                            />

                                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
                                                {new Date(entry.date).toLocaleDateString("id-ID", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </p>

                                            <article className="mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
                                                <div className="p-5">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${meta.pill}`}
                                                    >
                                                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                                        {meta.label}
                                                    </span>

                                                    {entry.type === "article" && entry.article && (
                                                        <>
                                                            <h2 className="mt-3 font-serif text-lg font-semibold leading-snug text-stone-900">
                                                                <Link
                                                                    href={articleHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {entry.article.title}
                                                                </Link>
                                                            </h2>

                                                            {entry.article.summary && (
                                                                <blockquote className="mt-2 border-l-2 border-stone-300 pl-3 text-sm italic leading-relaxed text-stone-600">
                                                                    {entry.article.summary}
                                                                </blockquote>
                                                            )}
                                                        </>
                                                    )}

                                                    {entry.type === "film" && film && (
                                                        <>
                                                            <h2 className="mt-3 font-serif text-lg font-semibold leading-snug text-stone-900">
                                                                <a
                                                                    href={filmHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {film.JUDUL_FILM}
                                                                </a>
                                                            </h2>

                                                            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2 text-xs">
                                                                <div>
                                                                    <dt className="uppercase tracking-wide text-amber-700/70">
                                                                        Tahun
                                                                    </dt>
                                                                    <dd className="font-semibold text-amber-900">
                                                                        {film.TAHUN_PRODUKSI}
                                                                    </dd>
                                                                </div>
                                                                <div className="min-w-0">
                                                                    <dt className="uppercase tracking-wide text-amber-700/70">
                                                                        Produksi
                                                                    </dt>
                                                                    <dd className="truncate font-semibold text-amber-900">
                                                                        {film.PRODUKSI}
                                                                    </dd>
                                                                </div>
                                                            </dl>
                                                        </>
                                                    )}

                                                    {entry.type === "poster" && poster && (
                                                        <>
                                                            <div className="-mx-5 overflow-hidden border-y border-stone-200 bg-stone-100">
                                                                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100">
                                                                    <Image
                                                                        src={poster.image_path}
                                                                        alt={poster.title || "Film poster"}
                                                                        fill
                                                                        sizes="100vw"
                                                                        className="object-contain p-3"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <h2 className="mt-3 font-serif text-lg font-semibold leading-snug text-stone-900">
                                                                <Link
                                                                    href={posterHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {poster.title}
                                                                </Link>
                                                            </h2>
                                                        </>
                                                    )}

                                                    {entry.type === "person" && entry.personName && (
                                                        <div className="mt-3 flex items-center gap-3">
                                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-teal-50 font-serif text-base font-semibold text-teal-800">
                                                                {entry.personName.charAt(0).toUpperCase()}
                                                            </div>

                                                            <h2 className="font-serif text-lg font-semibold leading-snug text-stone-900">
                                                                <a
                                                                    href={personHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {entry.personName}
                                                                </a>
                                                            </h2>
                                                        </div>
                                                    )}

                                                    {entry.description && (
                                                        <div className="mt-3 text-sm leading-relaxed text-stone-600">
                                                            {renderPortableText(entry.description)}
                                                        </div>
                                                    )}

                                                    {detailsHref && (
                                                        <DetailsLink
                                                            href={detailsHref}
                                                            isInternal={isInternalDetails}
                                                            accentClass={meta.text}
                                                        />
                                                    )}
                                                </div>
                                            </article>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <EmptyState message={buildEmptyMessage()} />
                )}
            </div>

            {/* Desktop Timeline */}
            <div className="hidden md:block">
                {hasVisibleEntries ? (
                    <div
                        ref={timelineContainerRef}
                        className="relative mt-24 overflow-x-auto overflow-y-visible pb-64 pt-64"
                    >
                        <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-stone-300 to-transparent" />

                        <div className="flex items-center gap-16">
                            {entries.map((entry: any, index: number) => {
                                const film =
                                    entry.type === "film" ? filmMap.get(entry.filmId) : null;

                                const poster =
                                    entry.type === "poster"
                                        ? posterMap.get(entry.poster?.supabaseId)
                                        : null;

                                const meta = getTypeMeta(entry.type);

                                const articleHref =
                                    entry.type === "article" && entry.article
                                        ? `/articles/${entry.article.title
                                            .toLowerCase()
                                            .replace(/[^a-z0-9]+/g, "-")
                                            .replace(/(^-|-$)/g, "")}`
                                        : null;

                                const filmHref = film
                                    ? `https://website-search-film.vercel.app/films/${film.no}`
                                    : null;

                                const posterHref = poster ? `/posters/${poster.id}` : null;

                                const personHref =
                                    entry.type === "person" && entry.personName
                                        ? `https://website-search-film.vercel.app/people/${encodeURIComponent(
                                            entry.personName
                                        )}`
                                        : null;

                                const detailsHref =
                                    articleHref ?? filmHref ?? posterHref ?? personHref;
                                const isInternalDetails =
                                    entry.type === "article" || entry.type === "poster";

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
                                                <span className="rounded-full border border-amber-800/30 bg-amber-50 px-4 py-1.5 font-serif text-xs font-semibold uppercase tracking-[0.3em] text-amber-900 shadow-sm">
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
                                            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg shadow-stone-900/[0.04] transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-stone-900/[0.08]">
                                                <div className="flex flex-1 flex-col p-6">
                                                    <div className="flex items-center justify-between gap-3">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${meta.pill}`}
                                                        >
                                                            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                                            {meta.label}
                                                        </span>

                                                        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-800">
                                                            {new Date(entry.date).toLocaleDateString("id-ID", {
                                                                day: "numeric",
                                                                month: "short",
                                                                year: "numeric",
                                                            })}
                                                        </span>
                                                    </div>

                                                    {entry.type === "article" && entry.article ? (
                                                        <>
                                                            <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-stone-900">
                                                                <Link
                                                                    href={articleHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {entry.article.title}
                                                                </Link>
                                                            </h2>

                                                            {entry.article.summary ? (
                                                                <blockquote className="mt-3 line-clamp-3 border-l-2 border-stone-300 pl-3 text-sm italic leading-relaxed text-stone-600">
                                                                    {entry.article.summary}
                                                                </blockquote>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    {entry.type === "film" && film ? (
                                                        <>
                                                            <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-stone-900">
                                                                <a
                                                                    href={filmHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {film.JUDUL_FILM}
                                                                </a>
                                                            </h2>

                                                            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2 text-xs">
                                                                <div>
                                                                    <dt className="uppercase tracking-wide text-amber-700/70">
                                                                        Tahun
                                                                    </dt>
                                                                    <dd className="font-semibold text-amber-900">
                                                                        {film.TAHUN_PRODUKSI}
                                                                    </dd>
                                                                </div>
                                                                <div className="min-w-0">
                                                                    <dt className="uppercase tracking-wide text-amber-700/70">
                                                                        Produksi
                                                                    </dt>
                                                                    <dd className="truncate font-semibold text-amber-900">
                                                                        {film.PRODUKSI}
                                                                    </dd>
                                                                </div>
                                                            </dl>

                                                            {entry.description ? (
                                                                <div className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600">
                                                                    {renderPortableText(entry.description)}
                                                                </div>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    {entry.type === "poster" && poster ? (
                                                        <>
                                                            <div className="-mx-6 mt-4 overflow-hidden border-y border-stone-200 bg-stone-100">
                                                                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100 shadow-inner">
                                                                    <Image
                                                                        src={poster.image_path}
                                                                        alt={poster.title || "Film poster"}
                                                                        fill
                                                                        sizes="320px"
                                                                        className="object-contain p-4"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-stone-900">
                                                                <Link
                                                                    href={posterHref!}
                                                                    className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                >
                                                                    {poster.title}
                                                                </Link>
                                                            </h2>

                                                            {entry.poster?.description ? (
                                                                <div className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
                                                                    {renderPortableText(entry.poster.description)}
                                                                </div>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    {entry.type === "person" && entry.personName ? (
                                                        <>
                                                            <div className="mt-4 flex items-center gap-3">
                                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-teal-50 font-serif text-lg font-semibold text-teal-800">
                                                                    {entry.personName.charAt(0).toUpperCase()}
                                                                </div>

                                                                <h2 className="font-serif text-xl font-semibold leading-snug text-stone-900">
                                                                    <a
                                                                        href={personHref!}
                                                                        className={`transition hover:text-amber-800 ${FOCUS_RING}`}
                                                                    >
                                                                        {entry.personName}
                                                                    </a>
                                                                </h2>
                                                            </div>

                                                            {entry.description ? (
                                                                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-stone-600">
                                                                    {entry.description}
                                                                </p>
                                                            ) : null}
                                                        </>
                                                    ) : null}

                                                    <div className="mt-auto">
                                                        {detailsHref && (
                                                            <DetailsLink
                                                                href={detailsHref}
                                                                isInternal={isInternalDetails}
                                                                accentClass={meta.text}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </article>
                                        </div>

                                        {isVisible && (
                                            <div
                                                className={`absolute left-1/2 w-px -translate-x-1/2 bg-stone-300 ${isAbove ? "bottom-1/2 h-9" : "top-1/2 h-9"
                                                    }`}
                                            />
                                        )}

                                        {isVisible && (
                                            <div
                                                className={`absolute left-1/2 top-1/2 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow ring-1 ring-stone-300 ${meta.dot}`}
                                            />
                                        )}

                                        {isVisible && (
                                            <div className="flex h-[520px] items-center justify-center">
                                                <span className="relative z-10 rounded-full border border-stone-300 bg-white px-4 py-1.5 font-serif text-sm font-semibold tracking-wide text-stone-800 shadow-sm">
                                                    {new Date(entry.date).getFullYear()}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="mt-16">
                        <EmptyState message={buildEmptyMessage()} />
                    </div>
                )}
            </div>
        </>
    );
}
