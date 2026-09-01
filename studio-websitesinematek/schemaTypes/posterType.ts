import { defineField, defineType } from 'sanity'

export const posterType = defineType({
    name: 'poster',
    title: 'Poster',
    type: 'document',
    fields: [
        defineField({
            name: 'supabaseId',
            title: 'Supabase Poster ID',
            type: 'number',
            validation: (Rule) => Rule.required().integer().positive(),
        }),

        defineField({
            name: 'description',
            title: 'Description',
            type: 'array',
            of: [{ type: 'block' }],
        }),
    ],
})