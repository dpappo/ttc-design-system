import type { CSSProperties } from 'react'
import { stations, tileColours, type Station } from './tokens.js'

export interface StationTileProps {
  station?: Station
  name?: string
  band?: boolean
  texture?: boolean
  className?: string
}

export function StationTile({
  station = 'St. George',
  name,
  band = true,
  texture = true,
  className = '',
}: StationTileProps) {
  const text = name?.trim().toUpperCase() || station.toUpperCase()
  const bandText = text === 'ST. GEORGE' ? 'ST GEORGE' : text
  const [field, trim] = stations[station]
  const units = Array.from(text).reduce(
    (n, c) => n + (/[ .I]/.test(c) ? 0.43 : /[MW]/.test(c) ? 1.15 : 0.88),
    0,
  )
  const style = {
    '--tile': tileColours[field],
    '--trim': tileColours[trim],
    '--letters':
      field === 'mint' && trim === 'green'
        ? '#183B32'
        : trim === 'black'
          ? '#1C1C1B'
          : tileColours[trim],
    '--size': Math.min(12, 76 / units) + 'cqw',
  } as CSSProperties
  return (
    <div
      role="img"
      aria-label={name?.trim() || station}
      className={'ttc-wall ' + className}
      data-texture={texture}
      data-band={band}
      style={style}
    >
      <div className="ttc-wall-field" aria-hidden="true">
        {band && (
          <div className="ttc-band">
            <span>{bandText}</span>
            <span>{bandText}</span>
          </div>
        )}
        <div className="ttc-wall-name">{text}</div>
      </div>
    </div>
  )
}
