import type { MenuContent, PageText, SiteSettings } from './types'
import pageText from './pageText.json'

export const defaultPageText: PageText = pageText

export const defaultSettings: SiteSettings = {
  phoneDisplay: '(07) 5498 2244',
  phoneTel: '0754982244',
  email: 'inquire@birchesrestaurant.com.au',
  addressLine1: '1350 Mt Mee Road',
  addressLine2: 'Mount Mee QLD 4521',
  mapsUrl: 'https://maps.google.com/?q=1350+Mt+Mee+Road+Mount+Mee+QLD+4521',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100054298069745',
  instagramUrl: 'https://www.instagram.com/explore/locations/310885898/birches-mt-mee/',
  hashtag: '#BirchesMtMee',
  hours: [
    { day: 'Monday', time: 'Closed' },
    { day: 'Tuesday', time: 'Closed' },
    { day: 'Wednesday', time: '10:30am to 3pm' },
    { day: 'Thursday', time: '10:30am to 3pm' },
    { day: 'Friday', time: '10:30am to 3pm, 6pm to 10pm' },
    { day: 'Saturday', time: '11am to 3:30pm, 6pm to 10pm' },
    { day: 'Sunday', time: 'Closed' },
  ],
  banner: {
    enabled: false,
    message: '',
  },
  bookingNote:
    "A booking isn't confirmed until one of us replies by phone or email. We're closed Sunday, Monday and Tuesday, so replies can be slower on those days.",
}

export const defaultMenu: MenuContent = {
  intro:
    'Our menu and prices change through the year, so please treat this as a guide to what you can expect. You’re welcome to make it three courses, with an entree, a main and a dessert. We’re always happy to talk you through it, so ring us or ask when you sit down about today’s specials, the desserts and what’s on for morning and afternoon tea. If there’s something you can’t eat, let us know when you book. GF means gluten free and DF means dairy free.',
  sections: [
    {
      title: 'Starters',
      items: [
        { name: 'Garlic and herb cheese bread', price: '$10.90' },
        {
          name: 'Slow roasted lamb ribs',
          price: '$28.90',
          dietary: ['GF'],
          description:
            'Tomato salsa, pesto yoghurt, pomegranate molasses and a dusting of dukkah.',
        },
        {
          name: 'Royal son-in-law eggs',
          price: '$21.90',
          dietary: ['GF', 'DF'],
          description:
            'Blistered boiled eggs with stripped chicken in a spiced tamarind caramel, ground peanuts and fried shallots.',
        },
        {
          name: 'Onion marmalade tart',
          price: '$21.90',
          description:
            'Puff pastry, Danish feta, roasted tomatoes and beetroot with balsamic syrup and basil olive oil.',
        },
        {
          name: 'Poppy pork plum & cashew spring rolls',
          price: '$23.90',
          dietary: ['DF'],
          description: 'Soy syrup, Thai ginger chilli jam and pickled cucumber.',
        },
        {
          name: 'Smoked salmon wonton stack',
          price: '$26.90',
          description: 'Layered salad, wonton crisps, aioli and balsamic.',
        },
        {
          name: 'Greek spiced calamari',
          price: '$25.90',
          dietary: ['GF', 'DF'],
          description:
            'Dressed salad leaves, turmeric pickled cauliflower, sundried tomatoes and olives, with aioli.',
        },
      ],
    },
    {
      title: 'Mains',
      items: [
        {
          name: 'Lamb shanks',
          price: '$39.90',
          dietary: ['GF'],
          description: 'Potato mash, broccolini, rosemary and mint demi-glaze.',
        },
        {
          name: 'Jamaican chicken and prawn curry',
          price: '$37.90',
          dietary: ['GF', 'DF'],
          description: 'Jasmine rice, poppadoms and housemade tropical relish.',
        },
        {
          name: 'Roasted duck',
          price: '$40.90',
          dietary: ['GF', 'DF'],
          description:
            'Duck Maryland on duck-fat potatoes and vegetable medley, with cranberry, port, orange and cherry sauce.',
        },
        {
          name: 'BBQ pork loin',
          price: '$39.90',
          dietary: ['GF'],
          description:
            'Baked pear and camembert, chat potatoes, vegetable medley, pear and cider cream.',
        },
        {
          name: 'Gourmet steak burger',
          price: '$27.90',
          description:
            'Salad garnish, cheese, housemade onion jam, beetroot relish and chips.',
        },
        {
          name: 'Fish of the day',
          price: '$39.90',
          dietary: ['GF'],
          description:
            'Grilled and topped with prawns, over potatoes and vegetable medley, with lemongrass, pickled ginger and citrus butter.',
        },
        {
          name: 'Grilled chicken & Moreton Bay bug',
          price: '$38.90',
          dietary: ['GF'],
          description:
            'Roasted pumpkin, broccolini, whisky seeded mustard and bacon cream.',
        },
        {
          name: 'Eye fillet steak',
          price: '$45.90',
          dietary: ['GF'],
          description:
            'Field mushroom, truffle spinach and mushroom potato mash, red wine jus and bacon jam.',
        },
      ],
    },
    {
      title: 'Morning & afternoon tea',
      note: 'The tea menu changes from day to day. Ask what’s on.',
      items: [
        {
          name: 'Scones with jam and cream',
          price: 'Daily',
        },
        {
          name: 'Orange cake',
          price: 'Daily',
          dietary: ['GF'],
        },
        {
          name: 'Rocky road',
          price: 'Daily',
        },
        {
          name: 'Coffee & tea',
          price: 'All day',
          description: 'Espresso coffee and a choice of teas.',
        },
      ],
    },
  ],
}
