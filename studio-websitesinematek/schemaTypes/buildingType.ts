import { defineField, defineType } from 'sanity'

export const buildingType = defineType({
  name: 'building',
  title: 'Building Info Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'location',
      title: 'Location / Address',
      type: 'string',
    }),
    defineField({
      name: 'facilities',
      title: 'Facilities & Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Facility Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Facility Description',
              type: 'text',
            }),
            defineField({
              name: 'photo',
              title: 'Facility Photo',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'name',
              media: 'photo',
              subtitle: 'description',
            },
          },
        },
      ],
      description: 'Add each facility as an item, with optional photo and description.',
    }),
    defineField({
      name: 'gallery',
      title: 'Building / Floor Photos',
      type: 'array',
      of: [{ type: 'image' }],
      options: { layout: 'grid' },
      description: 'Optional photos for the building or floors.',
    }),
    defineField({
      name: 'description',
      title: 'Detailed Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})