type SketchProps = {
  src: string
  alt: string
  name: string
  className?: string
  framed?: boolean
  width?: number
  height?: number
}

export default function Sketch({
  src,
  alt,
  name,
  className,
  framed = false,
  width = 864,
  height = 1152,
}: SketchProps) {
  const figureClass = className ? `sketch ${className}` : 'sketch'
  const image = (
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
  )

  return (
    <figure className={figureClass}>
      {framed ? <div className="sketch-frame">{image}</div> : image}
      <figcaption className="sketch-caption" aria-hidden="true">
        {name}
      </figcaption>
    </figure>
  )
}
