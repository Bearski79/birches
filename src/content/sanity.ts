import { createClient, type SanityClient } from '@sanity/client'
import groq from 'groq'
import { defaultMenu, defaultPageText, defaultSettings } from './defaults'
import type { Banner, HourRow, MenuContent, MenuItem, MenuSection, PageText, SiteContent, SiteSettings } from './types'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined
const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || 'production'
const apiVersion = '2025-01-01'

export const isSanityConfigured = Boolean(
  projectId && projectId !== 'yourProjectId' && projectId.trim().length > 0,
)

let client: SanityClient | null = null

function getClient() {
  if (!isSanityConfigured) return null
  if (!client) {
    client = createClient({
      projectId: projectId!,
      dataset,
      apiVersion,
      useCdn: true,
    })
  }
  return client
}

const settingsQuery = groq`*[_id == "siteSettings"][0]{
  phoneDisplay,
  phoneTel,
  email,
  addressLine1,
  addressLine2,
  mapsUrl,
  facebookUrl,
  instagramUrl,
  hashtag,
  hours[]{day, time},
  banner{enabled, message, startsAt, endsAt},
  bookingNote
}`

const menuQuery = groq`*[_id == "menu"][0]{
  intro,
  sections[]{
    title,
    note,
    items[]{name, price, description, dietary}
  }
}`

const pageTextQuery = groq`*[_id == "pageText"][0]{home, about, menu, events, contact}`

function pickString(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value : fallback
}

function mergeBanner(raw: Partial<Banner> | null | undefined): Banner {
  const startsAt = pickString(raw?.startsAt, '')
  const endsAt = pickString(raw?.endsAt, '')
  return {
    enabled: typeof raw?.enabled === 'boolean' ? raw.enabled : defaultSettings.banner.enabled,
    message: pickString(raw?.message, defaultSettings.banner.message),
    ...(startsAt ? { startsAt } : {}),
    ...(endsAt ? { endsAt } : {}),
  }
}

function mergeHours(raw: HourRow[] | null | undefined): HourRow[] {
  if (!raw?.length) return defaultSettings.hours
  return raw
    .filter((row) => row && pickString(row.day, '') && pickString(row.time, ''))
    .map((row) => ({ day: row.day, time: row.time }))
}

function mergeSettings(raw: Partial<SiteSettings> | null): SiteSettings {
  if (!raw) return defaultSettings
  return {
    phoneDisplay: pickString(raw.phoneDisplay, defaultSettings.phoneDisplay),
    phoneTel: pickString(raw.phoneTel, defaultSettings.phoneTel),
    email: pickString(raw.email, defaultSettings.email),
    addressLine1: pickString(raw.addressLine1, defaultSettings.addressLine1),
    addressLine2: pickString(raw.addressLine2, defaultSettings.addressLine2),
    mapsUrl: pickString(raw.mapsUrl, defaultSettings.mapsUrl),
    facebookUrl: pickString(raw.facebookUrl, defaultSettings.facebookUrl),
    instagramUrl: pickString(raw.instagramUrl, defaultSettings.instagramUrl),
    hashtag: pickString(raw.hashtag, defaultSettings.hashtag),
    hours: mergeHours(raw.hours),
    banner: mergeBanner(raw.banner),
    bookingNote: pickString(raw.bookingNote, defaultSettings.bookingNote),
  }
}

function mergeMenuItems(items: MenuItem[] | null | undefined): MenuItem[] {
  if (!items?.length) return []
  return items
    .filter((item) => item && pickString(item.name, ''))
    .map((item) => ({
      name: item.name,
      price: pickString(item.price, '') || undefined,
      description: pickString(item.description, '') || undefined,
      dietary: Array.isArray(item.dietary) ? item.dietary.filter(Boolean) : undefined,
    }))
}

function mergeMenu(raw: Partial<MenuContent> | null): MenuContent {
  if (!raw?.sections?.length) return defaultMenu
  const sections: MenuSection[] = raw.sections
    .filter((section) => section && pickString(section.title, ''))
    .map((section) => ({
      title: section.title,
      note: pickString(section.note, '') || undefined,
      items: mergeMenuItems(section.items),
    }))
    .filter((section) => section.items.length > 0)

  if (!sections.length) return defaultMenu

  return {
    intro: pickString(raw.intro, defaultMenu.intro),
    sections,
  }
}

/** Each field falls back to the built-in wording when it's missing or blank in Sanity. */
export function mergePageText(raw: unknown): PageText {
  const source = (raw ?? {}) as Record<string, Record<string, unknown> | undefined>
  const merged = {} as Record<string, Record<string, string | boolean>>
  for (const [page, fields] of Object.entries(defaultPageText) as [string, Record<string, string | boolean>][]) {
    merged[page] = {}
    for (const [field, fallback] of Object.entries(fields)) {
      const value = source[page]?.[field]
      merged[page][field] =
        typeof fallback === 'boolean'
          ? typeof value === 'boolean' ? value : fallback
          : pickString(value, fallback)
    }
  }
  return merged as PageText
}

const defaultContent: SiteContent = {
  settings: defaultSettings,
  menu: defaultMenu,
  pageText: defaultPageText,
  fromCms: false,
}

export async function loadSiteContent(): Promise<SiteContent> {
  const sanity = getClient()
  if (!sanity) return defaultContent

  try {
    const [settingsRaw, menuRaw, pageTextRaw] = await Promise.all([
      sanity.fetch(settingsQuery),
      sanity.fetch(menuQuery),
      sanity.fetch(pageTextQuery),
    ])

    return {
      settings: mergeSettings(settingsRaw),
      menu: mergeMenu(menuRaw),
      pageText: mergePageText(pageTextRaw),
      fromCms: Boolean(settingsRaw || menuRaw || pageTextRaw),
    }
  } catch (error) {
    console.warn('Sanity content unavailable, using defaults.', error)
    return defaultContent
  }
}

export function isBannerActive(banner: SiteSettings['banner'], now = new Date()) {
  if (!banner?.enabled || !banner.message?.trim()) return false
  if (banner.startsAt && now < new Date(banner.startsAt)) return false
  if (banner.endsAt && now > new Date(banner.endsAt)) return false
  return true
}

export function formatMenuItemName(name: string, dietary?: string[]) {
  if (!dietary?.length) return name
  return `${name} (${dietary.join(', ')})`
}
