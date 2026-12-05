import { useId } from 'react'

type SketchProps = {
  src: string
  alt: string
  name: string
  className?: string
  framed?: boolean
}

export default function Sketch({ src, alt, name, className, framed = false }: SketchProps) {
  const tooltipId = useId()
  const figureClass = className ? `sketch ${className}` : 'sketch'
  const image = <img src={src} alt={alt} loading="lazy" />

  return (
    <figure
      className={figureClass}
      tabIndex={0}
      aria-label={name}
      aria-describedby={tooltipId}
    >
      {framed ? <div className="sketch-frame">{image}</div> : image}
      <figcaption className="sketch-caption" id={tooltipId} role="tooltip">
        {name}
      </figcaption>
    </figure>
  )
}
