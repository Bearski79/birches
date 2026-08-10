import { defineField, defineType } from 'sanity'

export const menu = defineType({
  name: 'menu',
  title: 'Menu',
  type: 'document',
  fields: [
    defineField({
      name: 'intro',
      title: 'Intro note',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'sections',
      title: 'Menu sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          fields: [
            defineField({
              name: 'title',
              title: 'Section title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'note',
              title: 'Section note',
              type: 'string',
            }),
            defineField({
              name: 'items',
              title: 'Items',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'menuItem',
                  fields: [
                    defineField({
                      name: 'name',
                      title: 'Name',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'price',
                      title: 'Price',
                      type: 'string',
                      description: 'e.g. $39.90 or Daily',
                    }),
                    defineField({
                      name: 'description',
                      title: 'Description',
                      type: 'text',
                      rows: 3,
                    }),
                    defineField({
                      name: 'dietary',
                      title: 'Dietary tags',
                      type: 'array',
                      of: [{ type: 'string' }],
                      options: {
                        list: [
                          { title: 'GF', value: 'GF' },
                          { title: 'DF', value: 'DF' },
                          { title: 'V', value: 'V' },
                          { title: 'VG', value: 'VG' },
                        ],
                      },
                    }),
                  ],
                  preview: {
                    select: { title: 'name', subtitle: 'price' },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: { title: 'title', items: 'items' },
            prepare({ title, items }) {
              const count = Array.isArray(items) ? items.length : 0
              return {
                title: title || 'Section',
                subtitle: `${count} item${count === 1 ? '' : 's'}`,
              }
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Menu' }),
  },
})
