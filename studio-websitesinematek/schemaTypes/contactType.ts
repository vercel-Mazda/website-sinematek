import {defineType, defineField} from 'sanity';

export const contactType = defineType({
    name: 'contact',
    title: 'Kontak',
    type: 'document',
    fields: [defineField({
        name: 'email',
        title: 'Email',
        type: 'string',
        validation: (Rule) => Rule.required().email(),
    }), defineField({
        name: 'phone',
        title: 'Phone',
        type: 'string',
    }), defineField({
        name: 'address',
        title: 'Address',
        type: 'string',
    })
    ]
})