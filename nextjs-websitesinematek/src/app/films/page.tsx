import Link from "next/link";
import { getFilms, searchFilms } from "@/lib/supabase/films";

interface FilmsPageProps {
    searchParams: Promise<{
        q?: string;
        page?: string;
    }>;
}

export default async function FilmsPage({
    searchParams,
}: FilmsPageProps) {
    const { q, page: pageParam } = await searchParams;

    const query = q?.trim() ?? "";
    const page = Math.max(1, Number(pageParam) || 1);

    const limit = 20;
    const offset = (page - 1) * limit;

    const result = query
        ? await searchFilms(query, limit, offset)
        : await getFilms(limit, offset);

    const films = result.data;
    const total = result.total;

    const totalPages = Math.ceil(total / limit);

    return (
        <main>
            <h1>Film Catalogue</h1>

            <form method="GET">
                <input
                    type="search"
                    name="q"
                    placeholder="Search films..."
                    defaultValue={query}
                />
                <button type="submit">Search</button>
            </form>

            {query && <p>Search results for: "{query}"</p>}

            {films.length === 0 ? (
                <p>No films found.</p>
            ) : (
                films.map((film) => (
                    <article key={film.no}>
                        <h2>
                            <Link href={`/films/${film.no}`}>
                                {film.JUDUL_FILM}
                            </Link>
                        </h2>

                        <p>{film.TAHUN_PRODUKSI}</p>
                        <p>{film.PRODUKSI}</p>
                    </article>
                ))
            )}

            {totalPages > 1 && (
                <nav>
                    {page > 1 && (
                        <a
                            href={`/films?${new URLSearchParams({
                                ...(query ? { q: query } : {}),
                                page: String(page - 1),
                            }).toString()}`}
                        >
                            Previous
                        </a>
                    )}

                    <span>
                        {" "}
                        Page {page} of {totalPages}{" "}
                    </span>

                    {page < totalPages && (
                        <a
                            href={`/films?${new URLSearchParams({
                                ...(query ? { q: query } : {}),
                                page: String(page + 1),
                            }).toString()}`}
                        >
                            Next
                        </a>
                    )}
                </nav>
            )}
        </main>
    );
}