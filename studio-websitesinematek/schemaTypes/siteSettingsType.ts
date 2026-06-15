import { defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Settings Label',
      type: 'string',
      initialValue: 'Main Settings',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'libraryUrl',
      title: 'Library / Database Link',
      type: 'url',
      description: 'Used on the Library page for the external database portal.',
    }),
    defineField({
      name: 'searchFilmUrl',
      title: 'Search Film Link',
      type: 'url',
      description: 'Add your film search / catalog URL here so it appears on the Library page.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
