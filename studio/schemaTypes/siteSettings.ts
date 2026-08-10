import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({
      name: 'phoneDisplay',
      title: 'Phone (display)',
      type: 'string',
      description: 'How it appears on the site, e.g. (07) 5498 2244',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phoneTel',
      title: 'Phone (link)',
      type: 'string',
      description: 'Digits only for click-to-call, e.g. 0754982244',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'addressLine1',
      title: 'Address line 1',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'addressLine2',
      title: 'Address line 2',
      type: 'string',
    }),
    defineField({
      name: 'mapsUrl',
      title: 'Google Maps URL',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      type: 'url',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
    }),
    defineField({
      name: 'hashtag',
      title: 'Hashtag',
      type: 'string',
      description: 'Include the #, e.g. #BirchesMtMee',
    }),
    defineField({
      name: 'hours',
      title: 'Opening hours',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'day', title: 'Day', type: 'string' }),
            defineField({ name: 'time', title: 'Hours / note', type: 'string' }),
          ],
          preview: {
            select: { title: 'day', subtitle: 'time' },
          },
        },
      ],
    }),
    defineField({
      name: 'banner',
      title: 'Site alert banner',
      type: 'object',
      description: 'Holiday closures and temporary notices shown at the top of the site',
      fields: [
        defineField({
          name: 'enabled',
          title: 'Show banner',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({
          name: 'message',
          title: 'Message',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'startsAt',
          title: 'Show from (optional)',
          type: 'datetime',
        }),
        defineField({
          name: 'endsAt',
          title: 'Show until (optional)',
          type: 'datetime',
        }),
      ],
    }),
    defineField({
      name: 'bookingNote',
      title: 'Contact form booking note',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site settings' }),
  },
})
