import { client } from "@/sanity/client";

export const TIMELINE_QUERY = `
  *[_type == "timelineEntry"] | order(date asc) {
    _id,
    date,
    type,
    description,
    article->{
      _id,
      title,
      heroImage,
      publishedAt,
      summary
    },
    poster->{
        _id,
        supabaseId,
        description
      },
    filmId
  }
`;
export async function getPosterBySupabaseId(id: number) {
    return client.fetch(
        `*[_type == "poster" && supabaseId == $id][0]{
            _id,
            supabaseId,
            description
        }`,
        { id }
    );
}

export async function getTimelineEntries() {
    return client.fetch(
        TIMELINE_QUERY,
        {},
        { next: { revalidate: 0 } }
    );
}