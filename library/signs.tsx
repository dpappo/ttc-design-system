import type { CSSProperties, ReactNode } from 'react'
import { lines, type Line } from './tokens.js'
import { Arrow, arrowCodes, LineBadge, Pictogram, type Direction } from './symbols.js'
import { core } from './coreData.js'
import { Graphic, Paths } from './Graphic.js'

export type Service = 'regular' | 'express' | 'night' | 'limited'
const routes = { regular: '001', limited: '002', night: '003', express: '004' }
export function RouteBadge({ route, service = 'regular' }: { route: string; service?: Service }) {
  const layers = core['G-08-A' + routes[service]][4]
  const marked = service === 'limited' || service === 'night'
  const width = marked ? 540 : 790
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 375"
      className="ttc-route"
      data-service={service}
      role="img"
      aria-label={service + ' service, route ' + route}
    >
      <Paths layers={layers.filter((_, i) => i !== (service === 'regular' ? 1 : 2))} />
      <text
        x="110"
        y="301"
        fill={service === 'limited' ? 'var(--ttc-black)' : 'white'}
        fontWeight="bold"
        fontSize="320"
        textLength={route.length * 184 > width ? width : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {route}
      </text>
    </svg>
  )
}

function Sign({
  arrow,
  marks,
  exit,
  title,
  detail,
}: {
  arrow: Direction
  marks: ReactNode
  exit?: boolean
  title: string
  detail?: string
}) {
  const end = arrow.endsWith('right') || arrow.startsWith('right-')
  const arrowNumber = Number(arrowCodes[arrow]) % 100
  const exitArrow = arrowNumber <= 8 ? arrowNumber : end ? 7 : 6
  const width = Math.max(title.length, (detail?.length || 0) * (exit ? 1 : 0.7))
  // Reserve a full spacer between the two exit messages (§2.16.4).
  const units = (exit ? 4 + (marks ? 1 : 0) : 3) + width * (detail ? 0.24 : 0.35)
  return (
    <div className="ttc-sign-wrap">
      <div
        className="ttc-sign"
        data-end={end}
        data-exit={!!exit}
        style={{ '--module': Math.min(14.286, 100 / units) + 'cqw' } as CSSProperties}
      >
        <Arrow direction={arrow} />
        <span className="ttc-marks">{marks}</span>
        <div className="ttc-message">
          <span>{title}</span>
          {detail && <span>{detail}</span>}
        </div>
        {exit && (
          <span className="ttc-egress" aria-hidden="true">
            <Graphic plate={core['G-09-A00' + (end ? '2' : '1')]} size="1em" label="" />
            <Graphic plate={core['G-09-A0' + (exitArrow + 9)]} size="1em" label="" />
          </span>
        )}
      </div>
    </div>
  )
}
export function DirectionSign({
  line,
  title,
  detail,
  arrow = 'left',
  accessible = false,
}: {
  line: Line
  title: string
  detail?: string
  arrow?: Direction
  accessible?: boolean
}) {
  return (
    <Sign
      arrow={arrow}
      title={title}
      detail={detail}
      marks={
        <>
          {accessible && <Pictogram symbol="accessible" />}
          <LineBadge line={line} ring />
        </>
      }
    />
  )
}
export function ExitSign({
  street,
  arrow = 'right',
  accessible = false,
  detail,
}: {
  street: string
  arrow?: Direction
  accessible?: boolean
  detail?: string
}) {
  return (
    <Sign
      arrow={arrow}
      exit
      title="Exit to"
      detail={[street, detail].filter(Boolean).join(', ')}
      marks={accessible && <Pictogram symbol="accessible" />}
    />
  )
}

// The public API retains the original name. The layout follows the JANE station ID in §2.13.4.
export function PlatformHeader({
  name,
  line,
  accessible = false,
  bus = false,
}: {
  name: string
  line: Line
  accessible?: boolean
  bus?: boolean
}) {
  return (
    <div className="ttc-sign-wrap">
      <div
        className="ttc-header"
        style={
          {
            '--module':
              Math.min(14.286, 100 / (2 + Number(accessible) + Number(bus) + name.length * 0.5)) + 'cqw',
          } as CSSProperties
        }
      >
        <Graphic plate={core['G-03-A002']} label="TTC" size="1em" background={false} />
        <strong>{name}</strong>
        <span className="ttc-marks">
          {accessible && <Pictogram symbol="accessible" />}
          <LineBadge line={line} ring />
          {bus && <Pictogram symbol="bus" />}
        </span>
      </div>
    </div>
  )
}
export function StopMarker({
  mode = 'bus',
  routes,
  stop,
  accessible = false,
}: {
  mode?: 'bus' | 'streetcar'
  routes: { route: string; service?: Service }[]
  stop: string
  accessible?: boolean
}) {
  return (
    <div className="ttc-marker">
      <div className="ttc-band-top">
        <Graphic plate={core['G-03-A002']} background={false} label="TTC" size="100%" />
      </div>
      <div>
        <Pictogram symbol={mode} surface="light" />
        {accessible && <Pictogram symbol="accessible" surface="light" />}
      </div>
      {routes.map(({ route, service }) => (
        <RouteBadge route={route} service={service} key={route} />
      ))}
      <div className="ttc-stop-id">
        <b>Next Vehicle</b>
        <small>Text this stop number</small>
        <strong>{stop}</strong>
        <small>To this number</small>
        <b>898882</b>
      </div>
    </div>
  )
}

export type Stop = { name: string; transfer?: Line }
export function LineDiagram({ line, stops, active }: { line: Line; stops: Stop[]; active?: number }) {
  return (
    <ol
      className="ttc-diagram"
      aria-label={lines[line].name + ' line'}
      style={{ '--track': lines[line].colour } as CSSProperties}
    >
      {stops.map(({ name, transfer }, index) => (
        <li key={index} aria-current={active === index ? 'location' : undefined}>
          <i aria-hidden="true" />
          <span>{name}</span>
          {transfer && (
            <span className="ttc-transfer">
              <LineBadge line={transfer} size={24} />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

export interface Arrival {
  route: string
  destination: string
  minutes: number | null
  service?: Service
}
export function ArrivalBoard({ heading, arrivals }: { heading: string; arrivals: Arrival[] }) {
  return (
    <section className="ttc-board" aria-label={heading}>
      <strong>{heading}</strong>
      {!arrivals.length && <div>No upcoming departures</div>}
      {arrivals.map(({ route, destination, minutes, service }, i) => (
        <div key={i}>
          <RouteBadge route={route} service={service} />
          <span>{destination}</span>
          <b>{minutes === null ? 'Unavailable' : minutes <= 0 ? 'Due' : minutes + ' min'}</b>
        </div>
      ))}
    </section>
  )
}
export function ServiceAlert({
  line,
  level = 'notice',
  title,
  children,
}: {
  line?: Line
  level?: 'notice' | 'delay' | 'closure'
  title: string
  children: ReactNode
}) {
  return (
    <div className="ttc-alert" data-level={level}>
      {line && <LineBadge line={line} size={40} />}
      <div>
        <strong>{title}</strong>
        {children}
      </div>
    </div>
  )
}

export function DestinationDisplay({
  route,
  name,
  destination,
  format = 'led',
}: {
  route: string
  name: string
  destination?: string
  format?: 'led' | 'rollsign'
}) {
  return (
    <div className="ttc-sign-wrap">
      <div className="ttc-destination" data-format={format}>
        <div
          style={{
            fontSize:
              Math.min(
                12,
                51 / Math.max(name.length, destination?.length || 0, 1),
                28 / Math.max(route.length, 1),
              ) + 'cqw',
          }}
        >
          <span>{route}</span>
          <div>
            {name}
            {destination && <div>{destination}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export function NextTrain({ destination, side }: { destination: string; side?: 'left' | 'right' }) {
  return (
    <div className="ttc-sign-wrap">
      <div className="ttc-next">
        <div>
          {side === 'left' && <Arrow direction="left" />}Next train
          {side === 'right' && <Arrow direction="right" />}
        </div>
        <div>{destination}</div>
      </div>
    </div>
  )
}
