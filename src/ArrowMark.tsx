import { Arrow, type Direction } from '../library'

export function ArrowMark({ way, size = 29 }: { way: Direction; size?: number }) {
  return (
    <span className="direction" aria-hidden="true">
      <Arrow direction={way} size={size} />
    </span>
  )
}
