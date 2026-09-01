import { supabase } from "./client";
import { FilmRecord } from "./types";

export async function getFilmById(id: number): Promise<FilmRecord | null> {
    const { data, error } = await supabase
        .from("Film_Poster")
        .select("*")
        .eq("no", id)
        .single();

    if (error) {
        console.error("Error fetching film:", error);
        return null;
    }

    return data;
}

export async function getFilms(
    limit = 20,
    offset = 0
): Promise<{ data: FilmRecord[]; total: number }> {
    const { data, error, count } = await supabase
        .from("Film_Poster")
        .select("*", { count: "exact" })
        .range(offset, offset + limit - 1);

    if (error) {
        console.error("Error fetching films:", error);
        return { data: [], total: 0 };
    }

    return {
        data: data ?? [],
        total: count ?? 0,
    };
}

export async function searchFilms(
    query: string,
    limit = 20,
    offset = 0
): Promise<{ data: FilmRecord[]; total: number }> {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
        return { data: [], total: 0 };
    }

    const { data, error, count } = await supabase
        .from("Film_Poster")
        .select("*", { count: "exact" })
        .or(
            `JUDUL_FILM.ilike.%${trimmedQuery}%,PRODUKSI.ilike.%${trimmedQuery}%,Sinopsis.ilike.%${trimmedQuery}%`
        )
        .range(offset, offset + limit - 1);

    if (error) {
        console.error("Error searching films:", error);
        return { data: [], total: 0 };
    }

    const results = (data ?? []).sort((a, b) => {
        const queryLower = trimmedQuery.toLowerCase();
        const titleA = a.JUDUL_FILM.toLowerCase();
        const titleB = b.JUDUL_FILM.toLowerCase();

        const score = (title: string) => {
            if (title === queryLower) return 1000;
            if (title.startsWith(queryLower)) return 500;
            if (title.includes(queryLower)) return 200;
            return 10;
        };

        return score(titleB) - score(titleA);
    });

    return {
        data: results,
        total: count ?? 0,
    };
}

export async function getFilmsByIds(
    ids: number[]
): Promise<FilmRecord[]> {
    if (ids.length === 0) {
        return [];
    }

    const { data, error } = await supabase
        .from("Film_Poster")
        .select("*")
        .in("no", ids);

    if (error) {
        console.error("Error fetching timeline films:", error);
        return [];
    }

    return data ?? [];
}