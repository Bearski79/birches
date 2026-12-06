import { useId } from 'react'

type Town = { name: string; x: number; y: number; dx?: number; dy?: number; anchor?: 'start' | 'end' | 'middle' }

const TOWNS: Town[] = [
  { name: "D'Aguilar", x: 230, y: 95, dx: -12, dy: 24, anchor: 'end' },
  { name: 'Wamuran', x: 345, y: 80, dy: -16, anchor: 'middle' },
  { name: 'Caboolture', x: 440, y: 105, dx: 12, dy: -8 },
  { name: 'Mt Mee', x: 258, y: 282, dx: -12, dy: 5, anchor: 'end' },
  { name: 'Dayboro', x: 285, y: 380, dx: -12, dy: 5, anchor: 'end' },
  { name: 'Petrie', x: 440, y: 440, dy: -12, anchor: 'middle' },
  { name: 'Samford', x: 322, y: 520, dx: -12, dy: 5, anchor: 'end' },
  { name: 'Brisbane', x: 520, y: 660, dx: -12, dy: 5, anchor: 'end' },
]

const HIGHWAYS = [
  // D'Aguilar Highway through D'Aguilar and Wamuran to Caboolture
  'M40 52 C110 70 180 88 230 95 S310 78 345 80 S410 95 440 105',
  // Bruce Highway
  'M440 105 C468 180 486 262 492 340 S505 520 520 660 L524 708',
]

const ROADS = [
  // Mt Mee Road (Tourist Drive 29), D'Aguilar down to Dayboro
  'M230 95 C244 140 257 182 262 230 S254 262 258 282 S276 342 285 380',
  // Campbells Pocket Road
  'M345 80 C330 122 300 162 263 204',
  // Dayboro Road to Petrie and the highway
  'M285 380 C340 402 390 430 440 440 S480 448 496 452',
  // Samford Road into Brisbane
  'M285 380 C298 430 310 480 322 520 C360 600 450 642 520 660',
]

// Hatched peaks, old survey-map style, for the D'Aguilar Range west of Mt Mee Road.
const RANGE = [
  [176, 168], [202, 186], [160, 206], [188, 224], [214, 246], [168, 252],
  [150, 296], [176, 310], [206, 330], [160, 350], [186, 362], [150, 400], [176, 418],
].map(([x, y]) => `M${x} ${y} l10 -15 l10 15 M${x + 12} ${y - 11} l4 7 M${x + 14} ${y - 6} l2 4`)

function Shield({ x, y, label, wide }: { x: number; y: number; label: string; wide?: boolean }) {
  const w = wide ? 34 : 24
  return (
    <g className="drive-map-shield" transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2} -11 h${w} v12 q0 9 ${-w / 2} 13 q${-w / 2} -4 ${-w / 2} -13 z`} />
      <text y="4" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

export default function DriveMap() {
  const id = useId()
  const pencil = `${id}-pencil`
  const titleId = `${id}-title`
  const descId = `${id}-desc`

  return (
    <svg
      className="drive-map"
      viewBox="0 0 640 720"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>Map of the drive up to Birches on Mt Mee</title>
      <desc id={descId}>
        Birches is at 1350 Mt Mee Road, just north of Mt Mee. From Brisbane, one way is through
        Samford and Dayboro and up Mt Mee Road. The other is the Bruce Highway to Caboolture, then
        the D&apos;Aguilar Highway west through Wamuran, and up Campbells Pocket Road or through
        D&apos;Aguilar onto Mt Mee Road. Not to scale.
      </desc>

      <defs>
        <filter id={pencil} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>

      <rect className="drive-map-paper" width="640" height="720" rx="6" />

      <path
        className="drive-map-bay"
        d="M640 300 C612 318 596 352 604 392 S580 452 592 500 S566 574 582 620 S560 690 572 720 L640 720 Z"
      />
      <text className="drive-map-water" transform="translate(618 520) rotate(-82)" textAnchor="middle">
        Moreton Bay
      </text>

      <path
        className="drive-map-bay"
        d="M346 478 C360 462 392 466 404 476 S436 470 440 488 S420 512 398 506 S356 512 348 498 Z"
      />
      <text className="drive-map-water drive-map-water--small" x="394" y="532" textAnchor="middle">
        Lake Samsonvale
      </text>

      <image
        className="drive-map-tracing"
        href="/images/tracings/eucalypt-leaf.webp"
        x="8"
        y="96"
        width="96"
        height="150"
        transform="rotate(-12 56 171)"
      />
      <image
        className="drive-map-sketch"
        href="/images/sketches/bottlebrush.webp"
        x="500"
        y="128"
        width="132"
        height="176"
      />
      <image
        className="drive-map-sketch"
        href="/images/sketches/red-necked-wallaby.webp"
        x="22"
        y="470"
        width="170"
        height="227"
      />

      <g filter={`url(#${pencil})`}>
        <g className="drive-map-range">
          {RANGE.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {HIGHWAYS.map((d) => (
          <path key={d} className="drive-map-highway" d={d} />
        ))}
        {ROADS.map((d) => (
          <path key={d} className="drive-map-road" d={d} />
        ))}
      </g>

      <text className="drive-map-range-label" transform="translate(132 300) rotate(-80)" textAnchor="middle">
        D&apos;Aguilar Range
      </text>

      <Shield x={296} y={84} label="85" />
      <Shield x={240} y={128} label="29" />
      <Shield x={392} y={428} label="58" />
      <Shield x={512} y={560} label="M1" wide />

      <text className="drive-map-road-label" transform="translate(224 170) rotate(78)">
        Mt Mee Rd
      </text>
      <text className="drive-map-road-label" transform="translate(296 188) rotate(-56.5)">
        Campbells Pocket Rd
      </text>
      <text className="drive-map-road-label" transform="translate(502 226) rotate(81)">
        Bruce Hwy
      </text>

      {TOWNS.map((town) => (
        <g key={town.name}>
          <circle className="drive-map-town" cx={town.x} cy={town.y} r="5" />
          <text
            className="drive-map-label"
            x={town.x + (town.dx ?? 0)}
            y={town.y + (town.dy ?? 0)}
            textAnchor={town.anchor ?? 'start'}
          >
            {town.name}
          </text>
        </g>
      ))}

      <g className="drive-map-birches">
        <circle cx="262" cy="230" r="15" className="drive-map-pin-ring" />
        <circle cx="262" cy="230" r="7" className="drive-map-pin" />
        <path d="M277 230 H300" className="drive-map-leader" />
        <text x="306" y="224" className="drive-map-name">
          Birches
        </text>
        <text x="306" y="244" className="drive-map-address">
          1350 Mt Mee Rd
        </text>
      </g>

      <g className="drive-map-compass" transform="translate(588 64)">
        <path d="M0 26 L0 -18 M-7 -8 L0 -20 L7 -8" />
        <text y="-26" textAnchor="middle">
          N
        </text>
      </g>

      <text className="drive-map-note" x="620" y="704" textAnchor="end">
        Not to scale
      </text>
    </svg>
  )
}
