import { defineField, defineType } from 'sanity'
import defaults from '../../src/content/pageText.json'

// Field names and starting wording come from the website's built-in copy, so the two
// can't drift apart. A blank field shows the built-in wording on the site.
const PAGES: Record<keyof typeof defaults, string> = {
  home: 'Home page',
  about: 'About page',
  menu: 'Menu page',
  events: 'Events page',
  contact: 'Contact page',
}

const LABELS: Record<string, string> = {
  heroText: 'Text over the main photo',
  lede: 'Intro under the page title',
  splitHeading: 'Queenslander heading',
  splitText: 'Queenslander text',
  shareHeading: 'Find us online heading',
  shareText: 'Find us online text',
  driveHeading: 'Scenic drive heading',
  driveText: 'Scenic drive text',
  nameHeading: 'Why Birches heading',
  nameText: 'Why Birches text',
  mountainHeading: 'Mt Mee heading',
  mountainText: 'Mt Mee text',
  insideHeading: 'Inside heading',
  insideText: 'Inside text',
  foodHeading: 'Food heading',
  foodText: 'Food text',
  functionsHeading: 'Weddings and functions heading',
  functionsText: 'Weddings and functions text',
  sketchHeading: 'Sketches heading',
  showAcknowledgement: 'Show the acknowledgement of Country',
  acknowledgementText: 'Acknowledgement of Country',
  dahmongahText: 'Dahmongah line under the acknowledgement',
  seatingHeading: 'Seating heading',
  seatingText: 'Seating text',
  weddingsHeading: 'Weddings heading',
  weddingsText: 'Weddings text',
  christmasHeading: 'Christmas in July heading',
  christmasText: 'Christmas in July text',
  valentinesHeading: "Valentine's Day heading",
  valentinesText: "Valentine's Day text",
  partiesHeading: 'Parties and groups heading',
  partiesText: 'Parties and groups text',
  talkHeading: 'Talk to us heading',
  talkText: 'Talk to us text',
  walkInNote: 'Walk-in note under phone and email',
  socialText: 'Social text',
  directionsHeading: 'Finding us heading',
  directionsText: 'Finding us directions',
  printNote: 'Note under the directions',
  parkingHeading: 'Parking heading',
  parkingText: 'Parking text',
}

const PLACEHOLDERS =
  'You can type {open days}, {dinner days}, {closed days}, {phone}, {email} or {hashtag} and the site fills them in from Site settings.'

export const pageText = defineType({
  name: 'pageText',
  title: 'Page text',
  type: 'document',
  initialValue: defaults,
  fields: (Object.keys(PAGES) as (keyof typeof defaults)[]).map((page) =>
    defineField({
      name: page,
      title: PAGES[page],
      type: 'object',
      description: PLACEHOLDERS,
      options: { collapsible: true, collapsed: page !== 'home' },
      fields: Object.entries(defaults[page]).map(([field, value]) =>
        typeof value === 'boolean'
          ? defineField({ name: field, title: LABELS[field] ?? field, type: 'boolean' })
          : defineField({
              name: field,
              title: LABELS[field] ?? field,
              type: field.endsWith('Heading') ? 'string' : 'text',
              ...(field.endsWith('Heading') ? {} : { rows: 4 }),
            }),
      ),
    }),
  ),
  preview: {
    prepare: () => ({ title: 'Page text' }),
  },
})
