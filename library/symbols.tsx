import { core } from './coreData.js'
import { Graphic, type Size } from './Graphic.js'
import type { Line } from './tokens.js'

export const arrowCodes = {
  'down-left': '001',
  'down-right': '002',
  'up-left': '003',
  'up-right': '004',
  down: '005',
  left: '006',
  right: '007',
  up: '008',
  'u-turn': '009',
  'down-then-left': '010',
  'down-then-right': '011',
  'up-then-left': '012',
  'up-then-right': '013',
  'left-then-down': '014',
  'right-then-down': '015',
  'left-then-up': '016',
  'right-then-up': '017',
  'down-then-down-left': '020',
  'down-then-down-right': '021',
  'up-then-up-left': '022',
  'up-then-up-right': '023',
  'left-then-down-left': '024',
  'right-then-down-right': '025',
  'left-then-up-left': '026',
  'right-then-up-right': '027',
  'boxed-down-left': '101',
  'boxed-down-right': '102',
  'boxed-up-left': '103',
  'boxed-up-right': '104',
  'boxed-down': '105',
  'boxed-left': '106',
  'boxed-right': '107',
  'boxed-up': '108',
} as const
export type Direction = keyof typeof arrowCodes

export function Arrow({ direction, size = '1em' }: { direction: Direction; size?: Size }) {
  return (
    <Graphic
      plate={core['G-01-A' + arrowCodes[direction]]}
      size={size}
      className="ttc-arrow"
      label={'Arrow pointing ' + direction}
      background={false}
      colour={direction.startsWith('boxed-') ? undefined : 'currentColor'}
    />
  )
}

export function LineBadge({
  line,
  size = 40,
  ring = false,
}: {
  line: Line
  size?: number
  ring?: boolean
}) {
  const plate = core['G-02-A' + (ring ? '00' : '10') + line]
  return (
    <Graphic
      plate={plate}
      size={size}
      className="ttc-badge"
      label={'Line ' + line}
      background={false}
      viewBox={ring ? '125 125 750 750' : '0 0 1000 1000'}
    />
  )
}

export const symbolCodes = {
  accessible: ['A001', 'A101'],
  elevator: ['A002', 'A102'],
  ramp: ['A003', 'A103'],
  'accessible-washroom': ['A004', 'A104'],
  escalator: ['B001', 'B201'],
  'escalator-down': ['B002', 'B202'],
  'escalator-up': ['B003', 'B203'],
  stairs: ['B004', 'B204'],
  fares: ['B006', 'B208'],
  information: ['B007', 'B209'],
  subway: ['B009', 'B211'],
  bus: ['B010', 'B212'],
  streetcar: ['B011', 'B213'],
  washroom: ['B025', 'B227'],
} as const
export type SymbolName = keyof typeof symbolCodes
type IconProps = { size?: Size; surface?: 'dark' | 'light'; 'aria-hidden'?: boolean; weight?: string }
function symbolComponent(symbol: SymbolName) {
  return function SymbolIcon({ size = '1em', surface = 'dark', 'aria-hidden': hidden }: IconProps) {
    const plate = core['G-04-' + symbolCodes[symbol][surface === 'dark' ? 0 : 1]]
    return (
      <Graphic
        plate={plate}
        size={size}
        label={hidden ? '' : plate[0]}
        background={false}
        className="ttc-symbol"
        viewBox={surface === 'dark' ? '125 125 750 750' : '0 0 1000 1000'}
      />
    )
  }
}

export const pictograms = Object.fromEntries(
  (Object.keys(symbolCodes) as SymbolName[]).map((key) => [key, symbolComponent(key)]),
) as Record<SymbolName, ReturnType<typeof symbolComponent>>

export function Pictogram({ symbol, ...props }: { symbol: SymbolName } & IconProps) {
  const Icon = pictograms[symbol]
  return <Icon {...props} />
}
