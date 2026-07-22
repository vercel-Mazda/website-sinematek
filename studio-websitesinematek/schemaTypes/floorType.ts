import {defineType, defineField, defineArrayMember} from 'sanity';

export const floorType = defineType({
    name: 'floor',
    title: 'Lantai',
    type: 'document',
    fields: [
        defineField({
            name: 'Floor',
            title: 'Lantai',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'Floor',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'order',
            title: 'Floor Order',
            type: 'number',
            validation: (Rule) => Rule.required().min(0),
            description: 'Lower numbers appear earlier in lists. Use 0 for basement, 1 for ground floor, etc.',
        }),
        defineField({
            name: 'heroImage',
            title: 'Hero Image',
            type: 'image',
            options: { hotspot: true },
            fields: [
                defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
                defineField({ name: 'description', title: 'Image description', type: 'text' }),
            ],
        }),
        defineField({
            name: 'gallery',
            title: 'Additional Photos',
            type: 'array',
            of: [{ type: 'image', fields: [
                defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
                defineField({ name: 'description', title: 'Image description', type: 'text' }),
            ] }],
            description: 'Upload extra pictures for this floor.',
        }),
        defineField({
            name: 'deskripsi',
            title: 'Deskripsi',
            type: 'text',
            validation: (Rule) => Rule.required(),
        })
    ]
});