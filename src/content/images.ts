import imageVariants from './imageVariants.json'

const variants: Record<string, { width: number; variants: number[] }> = imageVariants

/** src, srcSet and sizes for a photo, so phones and small tiles get a smaller file. */
export function responsiveImage(src: string, sizes: string) {
  const entry = variants[src]
  if (!entry) return { src }
  const base = src.replace(/\.webp$/, '')
  const srcSet = [...entry.variants.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${entry.width}w`].join(', ')
  return { src, srcSet, sizes }
}
