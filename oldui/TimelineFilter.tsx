"use client";

interface TimelineFilterProps {
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

export default function TimelineFilter({
    activeFilter,
    onFilterChange,
}: TimelineFilterProps) {
    const filters = [
        { label: "All", value: "all" },
        { label: "Articles", value: "article" },
        { label: "Films", value: "film" },
        { label: "Posters", value: "poster" },
        { label: "People", value: "person" },
    ];

    return (
        <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    type="button"
                    onClick={() => onFilterChange(filter.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${activeFilter === filter.value
                            ? "border-amber-800 bg-amber-800 text-white"
                            : "border-stone-300 bg-white text-stone-700 hover:border-amber-800 hover:text-amber-800"
                        }`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
}