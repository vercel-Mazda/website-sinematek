import { supabase } from "@/lib/supabase/client";

export async function getPostersByIds(ids: number[]) {
    if (ids.length === 0) {
        return [];
    }

    const { data, error } = await supabase
        .from("Posters")
        .select("id, title, image_path")
        .in("id", ids);

    if (error) {
        console.error("Supabase poster lookup error:", error);
        return [];
    }

    return data ?? [];
}
export async function getPosterByFilmId(filmId: number) {
    const { data, error } = await supabase
        .from("Posters")
        .select("id, title, image_path")
        .eq("film_id", filmId)
        .maybeSingle();

    if (error) {
        console.error("Supabase poster lookup error:", {
            message: error.message,
            details: error.details,
            hint: error.hint,
            code: error.code,
        });
        return null;
    }

    return data;
}