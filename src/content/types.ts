import type pageTextDefaults from './pageText.json'

export type HourRow = {
  day: string
  time: string
}

export type Banner = {
  enabled: boolean
  message: string
  startsAt?: string
  endsAt?: string
}

export type SiteSettings = {
  phoneDisplay: string
  phoneTel: string
  email: string
  addressLine1: string
  addressLine2: string
  mapsUrl: string
  facebookUrl: string
  instagramUrl: string
  hashtag: string
  hours: HourRow[]
  banner: Banner
  bookingNote: string
}

export type MenuItem = {
  name: string
  price?: string
  description?: string
  dietary?: string[]
}

export type MenuSection = {
  title: string
  note?: string
  items: MenuItem[]
}

export type MenuContent = {
  intro: string
  sections: MenuSection[]
}

export type PageText = typeof pageTextDefaults

export type SiteContent = {
  settings: SiteSettings
  menu: MenuContent
  pageText: PageText
  fromCms: boolean
}
