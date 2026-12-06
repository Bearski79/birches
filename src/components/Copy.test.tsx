import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { defaultSettings } from '../content/defaults'
import { renderCopy } from './Copy'

const html = (text: string, settings = defaultSettings) =>
  renderToStaticMarkup(<>{renderCopy(text, settings)}</>)

describe('renderCopy', () => {
  it('fills in hours from Site settings', () => {
    expect(html('Open {open days}, dinner {dinner days}, closed {closed days}.')).toBe(
      'Open Wednesday to Saturday, dinner Friday and Saturday, closed Sunday to Tuesday.',
    )
  })

  it('links the phone number and email', () => {
    expect(html('Ring {phone}')).toBe(`Ring <a href="tel:${defaultSettings.phoneTel}">${defaultSettings.phoneDisplay}</a>`)
    expect(html('{email}')).toBe(`<a href="mailto:${defaultSettings.email}">${defaultSettings.email}</a>`)
  })

  it('forgives capitals and extra spaces in placeholders', () => {
    expect(html('{ Open Days }')).toBe('Wednesday to Saturday')
  })

  it('leaves unknown placeholders as typed so they are easy to spot', () => {
    expect(html('Call {fone}')).toBe('Call {fone}')
  })

  it('keeps Mt Mee on one line', () => {
    expect(html('On top of Mt Mee')).toBe('On top of <span class="nowrap">Mt Mee</span>')
  })

  it('drops the hashtag when none is set', () => {
    expect(html('Tag {hashtag}.', { ...defaultSettings, hashtag: '' })).toBe('Tag .')
  })
})
