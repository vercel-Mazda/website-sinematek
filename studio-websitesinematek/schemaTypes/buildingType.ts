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
      of: [{ type: 'string' }], // Creates a clean list of tags or bullet points
    }),
    defineField({
      name: 'description',
      title: 'Detailed Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})