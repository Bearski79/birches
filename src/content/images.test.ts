import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { responsiveImage } from './images'
import imageVariants from './imageVariants.json'

describe('responsiveImage', () => {
  it('lists the smaller copies and the full-size file', () => {
    const image = responsiveImage('/images/Wedding1.webp', '50vw')
    expect(image.srcSet).toBe(
      '/images/Wedding1-640.webp 640w, /images/Wedding1-960.webp 960w, /images/Wedding1-1280.webp 1280w, /images/Wedding1.webp 1920w',
    )
    expect(image.sizes).toBe('50vw')
  })

  it('falls back to a plain src for photos without copies', () => {
    expect(responsiveImage('/images/Food3.webp', '50vw')).toEqual({ src: '/images/Food3.webp' })
  })

  it('has every listed copy on disk', () => {
    for (const [src, { variants }] of Object.entries(imageVariants)) {
      for (const width of variants) {
        expect(existsSync(`public${src.replace(/\.webp$/, `-${width}.webp`)}`), `${src} at ${width}px`).toBe(true)
      }
    }
  })
})
