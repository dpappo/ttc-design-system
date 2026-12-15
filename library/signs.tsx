import type { CSSProperties, ReactNode } from 'react'
import {
  ArrowRightIcon,
  BusIcon,
  TramIcon,
  WheelchairIcon,
  MoonIcon,
  ElevatorIcon,
  TrainIcon,
  WarningIcon,
  InfoIcon,
} from '@phosphor-icons/react'
import { lines, type Line } from './tokens.js'

export function LineBadge({
  line,
  size = 40,
  ring = false,
}: {
  line: Line
  size?: number
  ring?: boolean
}) {
  const item = lines[line]
  // Large digits follow the historical palette. Small white-on-green digits need a darker field.
  const bg = line === 2 && size < 36 ? '#007C35' : item.colour
  return (
    <span
      role="img"
      aria-label={'Line ' + line}
      data-ring={ring}
      className="ttc-badge"
      style={{ '--disc': size + 'px', backgroundColor: bg, color: item.ink } as CSSProperties}
    >
      {line}
    </span>
  )
}

export type Service = 'regular' | 'express' | 'night' | 'limited'
export function RouteBadge({ route, service = 'regular' }: { route: string; service?: Service }) {
  return (
    <span
      className="ttc-route"
      data-service={service}
      role="img"
      aria-label={service + ' service, route ' + route}
    >
      {route}
      {service === 'night' && <MoonIcon aria-hidden weight="fill" />}
      {service === 'limited' && '*'}
    </span>
  )
}

export type Direction =
  'left' | 'up-left' | 'up' | 'up-right' | 'right' | 'down-right' | 'down' | 'down-left'
const angle: Record<Direction, number> = {
  left: 180,
  'up-left': 225,
  up: 270,
  'up-right': 315,
  right: 0,
  'down-right': 45,
  down: 90,
  'down-left': 135,
}
export function Arrow({ direction, size = '1em' }: { direction: Direction; size?: string | number }) {
  return (
    <ArrowRightIcon
      weight="bold"
      role="img"
      aria-label={'Arrow pointing ' + direction}
      size={size}
      style={{ transform: 'rotate(' + angle[direction] + 'deg)' }}
    />
  )
}
export const pictograms = {
  bus: BusIcon,
  streetcar: TramIcon,
  subway: TrainIcon,
  accessible: WheelchairIcon,
  elevator: ElevatorIcon,
}
export type SymbolName = keyof typeof pictograms
export function Pictogram({ symbol, size = '1em' }: { symbol: SymbolName; size?: string | number }) {
  const Icon = pictograms[symbol]
  return (
    <span
      className="ttc-symbol"
      role="img"
      aria-label={symbol}
      data-symbol={symbol}
      style={{ fontSize: size }}
    >
      <Icon aria-hidden weight={symbol === 'accessible' ? 'bold' : 'fill'} size="0.86em" />
    </span>
  )
}

function Sign({
  arrow,
  marks,
  title,
  detail,
}: {
  arrow: Direction
  marks: ReactNode
  title: string
  detail?: string
}) {
  const end = arrow.includes('right')
  return (
    <div className="ttc-sign-wrap">
      <div className="ttc-sign" data-end={end}>
        <Arrow direction={arrow} size="1.24em" />
        <span className="ttc-marks">{marks}</span>
        <div className="ttc-message">
          {title}
          {detail && <span>{detail}</span>}
        </div>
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
      title={street}
      detail={detail}
      marks={
        <>
          <span className="ttc-exit">Exit</span>
          {accessible && <Pictogram symbol="accessible" />}
        </>
      }
    />
  )
}

export function PlatformHeader({ name, line }: { name: string; line: Line }) {
  return (
    <div className="ttc-sign-wrap">
      <div className="ttc-header" style={{ borderTopColor: lines[line].colour }}>
        <strong>{name}</strong>
        <LineBadge line={line} ring />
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
      <div>
        <Pictogram symbol={mode} />
        {accessible && <Pictogram symbol="accessible" />}
      </div>
      {routes.map(({ route, service }) => (
        <RouteBadge route={route} service={service} key={route} />
      ))}
      <small>Stop {stop}</small>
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
  const Icon = level === 'notice' ? InfoIcon : WarningIcon
  return (
    <div className="ttc-alert" data-level={level}>
      <div>
        <Icon size={24} weight="fill" aria-hidden />
        {line && <LineBadge line={line} size={26} />}
        <strong>{title}</strong>
      </div>
      <div>{children}</div>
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
