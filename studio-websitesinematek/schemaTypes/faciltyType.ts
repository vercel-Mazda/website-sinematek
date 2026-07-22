import {defineType, defineField, defineArrayMember} from 'sanity';

export const facilityType = defineType({
    name: 'facility',
    title: 'Fasilitas',
    type: 'document',
    fields: [defineField({
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
            source: 'name',
            maxLength: 96,
            slugify: (input) =>
                input
                    .toLowerCase()
                    .replace(/\s+/g, '-')
                    .replace(/[^a-z0-9\-]/g, '')
                    .replace(/(^-|-$)/g, ''),
        },
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'name',
        title: 'Nama Fasilitas',
        type: 'string',
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'description',
        title: 'Deskripsi Fasilitas',
        type: 'text',
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'Lantai',
        title: 'Lantai',
        type: 'string',
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'photo',
        title: 'Foto Fasilitas',
        type: 'image',
        options: { hotspot: true },
        fields: [
            defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
            defineField({ name: 'description', title: 'Image description', type: 'text' }),
        ],
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'category',
        title: 'Kategori Ruang',
        type: 'string',
        options: {
            list: [
                { title: 'Archiving & Preservation', value: 'archiving' },
                { title: 'Public Theaters', value: 'theaters' },
                { title: 'Others', value: 'others' },
            ],
            layout: 'radio',
        },
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'gallery',
        title: 'Additional Photos',
        type: 'array',
        of: [{ type: 'image', fields: [
            defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
            defineField({ name: 'description', title: 'Image description', type: 'text' }),
        ] }],
        description: 'Upload extra pictures for this facility.',
    })
    ]
});