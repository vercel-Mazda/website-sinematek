import {defineField, defineType} from 'sanity'

export const organizationType = defineType({
  name: 'organization',
  title: 'Organization',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Organization Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroImage', title: 'Hero Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'category', title: 'Category', type: 'string'}),
    defineField({name: 'summary', title: 'Summary', type: 'text'}),
    defineField({name: 'body', title: 'Body Content', type: 'array', of: [{type: 'block'}]}),
  ],
})
