import {defineField, defineType} from 'sanity'

export const organizationType = defineType({
  name: 'organization',
  title: 'Organisasi',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Organization Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
      description: 'Lower numbers appear earlier on the organizations page.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Primary image shown on the organization card and detail page.',
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Photos',
      type: 'array',
      of: [{ type: 'image' }],
      options: { layout: 'grid' },
      description: 'Add more than one photo for this organization.',
    }),
    defineField({ name: 'category', title: 'Category', type: 'string' }),
    defineField({ name: 'summary', title: 'Summary', type: 'text' }),
    defineField({
      name: 'description',
      title: 'Long Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Use this field for the full organization description shown on the detail page.',
    }),
    defineField({ name: 'body', title: 'Body Content', type: 'array', of: [{ type: 'block' }] }),
  ],
})
