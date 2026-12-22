import { defineType, defineField, defineArrayMember } from 'sanity'

export const libraryType = defineType({
    name: 'library',
    title: 'Perpustakaan Sinematek',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Judul',
            type: 'string',
            initialValue: 'Perpustakaan Sinematek',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            type: 'slug',
            options: { source: 'title', maxLength: 96 },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'excerpt',
            title: 'Short summary',
            description: 'untuk ditampilkan pada pratinjau tautan',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.max(200),
        }),
        defineField({
            name: 'libraryUrl',
            title: 'Library / Database Link',
            type: 'url',
            description: 'Tautan portal basis data perpustakaan.',
        }),
        defineField({
            name: 'searchFilmUrl',
            title: 'Search Film Link',
            type: 'url',
            description: 'Tautan pencarian koleksi film.',
        }),
        defineField({
            name: 'mainImage',
            title: 'Cover image',
            type: 'image',
            options: { hotspot: true },
            fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })],
        }),
        defineField({
            name: 'gallery',
            title: 'Galeri Perpustakaan',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'image',
                    options: { hotspot: true },
                    fields: [
                        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
                        defineField({ name: 'caption', type: 'string', title: 'Caption' }),
                    ],
                }),
            ],
        }),
        defineField({
            name: 'body',
            title: 'Deskripsi Perpustakaan',
            type: 'array',
            of: [
                defineArrayMember({ type: 'block' }),
                defineArrayMember({
                    type: 'image',
                    options: { hotspot: true },
                    fields: [
                        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
                        defineField({ name: 'caption', type: 'string', title: 'Caption' }),
                    ],
                }),
            ],
        }),
    ],
})
