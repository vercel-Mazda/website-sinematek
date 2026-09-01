import { defineField, defineType } from "sanity";

export const timelineEntryType = defineType({
    name: "timelineEntry",
    title: "Timeline Entry",
    type: "document",

    fields: [
        defineField({
            name: "date",
            title: "Timeline Date",
            type: "date",
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "type",
            title: "Entry Type",
            type: "string",
            options: {
                list: [
                    { title: "Article", value: "article" },
                    { title: "Film", value: "film" },
                    { title: "Poster", value: "poster" },
                    { title: "Person", value: "person" }
                ],
                layout: "radio",
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: "article",
            title: "Article",
            type: "reference",
            to: [{ type: "article" }],
            hidden: ({ parent }) => parent?.type !== "article",
        }),

        defineField({
            name: "filmId",
            title: "Film ID",
            type: "number",
            description: "The 'no' value from the Supabase Film_Poster table.",
            hidden: ({ parent }) => parent?.type !== "film",
        }),

        defineField({
            name: "poster",
            title: "Poster",
            type: "reference",
            to: [{ type: "poster" }],
            hidden: ({ parent }) => parent?.type !== "poster",
        }),

        defineField({
            name: "personName",
            title: "Person Name",
            type: "string",
            description: "The exact 'Nama' value from the Supabase Data_Orang table.",
            hidden: ({ parent }) => parent?.type !== "person",
        }),

        defineField({
            name: "description",
            title: "Timeline Description",
            type: "array",
            of: [{ type: "block" }],
        }),
    ],
});