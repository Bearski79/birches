import { describe, expect, it } from 'vitest'
import { defaultPageText } from './defaults'
import { formatMenuItemName, isBannerActive, mergePageText } from './sanity'

describe('mergePageText', () => {
  it('uses the built-in wording when Sanity has nothing', () => {
    expect(mergePageText(null)).toEqual(defaultPageText)
  })

  it('takes edited fields and keeps the built-in wording for blank ones', () => {
    const merged = mergePageText({ home: { heroText: 'New hero text', splitHeading: '   ' } })
    expect(merged.home.heroText).toBe('New hero text')
    expect(merged.home.splitHeading).toBe(defaultPageText.home.splitHeading)
    expect(merged.events).toEqual(defaultPageText.events)
  })

  it('honours an on/off switch and keeps the built-in setting when it is unset', () => {
    expect(mergePageText({ about: { showAcknowledgement: false } }).about.showAcknowledgement).toBe(false)
    expect(mergePageText({ about: {} }).about.showAcknowledgement).toBe(true)
    expect(mergePageText({ about: { showAcknowledgement: 'no' } }).about.showAcknowledgement).toBe(true)
  })

  it('ignores fields the site does not know about', () => {
    const merged = mergePageText({ home: { somethingElse: 'x' } }) as unknown as Record<string, Record<string, string>>
    expect(merged.home.somethingElse).toBeUndefined()
  })
})

describe('isBannerActive', () => {
  const now = new Date('2026-07-10T12:00:00+10:00')

  it('needs to be switched on and have a message', () => {
    expect(isBannerActive({ enabled: true, message: 'Closed for a private function' }, now)).toBe(true)
    expect(isBannerActive({ enabled: false, message: 'Closed' }, now)).toBe(false)
    expect(isBannerActive({ enabled: true, message: '  ' }, now)).toBe(false)
  })

  it('respects the show from and show until dates', () => {
    const banner = { enabled: true, message: 'Closed', startsAt: '2026-07-01T00:00:00+10:00', endsAt: '2026-07-05T00:00:00+10:00' }
    expect(isBannerActive(banner, now)).toBe(false)
    expect(isBannerActive({ ...banner, endsAt: '2026-07-20T00:00:00+10:00' }, now)).toBe(true)
    expect(isBannerActive({ ...banner, startsAt: '2026-07-15T00:00:00+10:00', endsAt: undefined }, now)).toBe(false)
  })
})

describe('formatMenuItemName', () => {
  it('adds dietary labels in brackets', () => {
    expect(formatMenuItemName('Lamb shanks', ['GF'])).toBe('Lamb shanks (GF)')
    expect(formatMenuItemName('Garlic bread')).toBe('Garlic bread')
  })
})
