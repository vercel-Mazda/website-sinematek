"use client";

interface TimelineFilterProps {
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

// Presentational only — mirrors the type-color mapping used in
// TimelineContent so the filter pills visually match the entries
// they filter for.
const FILTER_DOT: Record<string, string> = {
    all: "bg-stone-800",
    article: "bg-stone-600",
    film: "bg-amber-700",
    poster: "bg-rose-700",
    person: "bg-teal-700",
};

export default function TimelineFilter({
    activeFilter,
    onFilterChange,
}: TimelineFilterProps) {
    const filters = [
        { label: "Semua", value: "all" },
        { label: "Artikel", value: "article" },
        { label: "Film", value: "film" },
        { label: "Poster", value: "poster" },
        { label: "Tokoh", value: "person" },
    ];

    return (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori arsip">
            {filters.map((filter) => {
                const isActive = activeFilter === filter.value;

                return (
                    <button
                        key={filter.value}
                        type="button"
                        onClick={() => onFilterChange(filter.value)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 ${isActive
                                ? "border-amber-800 bg-amber-800 text-white shadow-sm"
                                : "border-stone-300 bg-white text-stone-600 hover:border-amber-800 hover:text-amber-800"
                            }`}
                    >
                        <span
                            className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-white" : FILTER_DOT[filter.value]
                                }`}
                        />
                        {filter.label}
                    </button>
                );
            })}
        </div>
    );
}
