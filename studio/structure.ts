import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Birches content')
    .items([
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Menu')
        .id('menu')
        .child(S.document().schemaType('menu').documentId('menu')),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== 'siteSettings' && item.getId() !== 'menu',
      ),
    ])
