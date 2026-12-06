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
      S.listItem()
        .title('Page text')
        .id('pageText')
        .child(S.document().schemaType('pageText').documentId('pageText')),
      ...S.documentTypeListItems().filter(
        (item) => !['siteSettings', 'menu', 'pageText'].includes(item.getId() ?? ''),
      ),
    ])
