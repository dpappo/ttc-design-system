import type { Layer, Plate } from './graphicData.js'
import { palette } from './tokens.js'

export type { Plate }
export type Size = number | string

// PDF preview inks in the source cells differ from the specified RGB values in §2.4.
const inks: Record<string, string> = {
  '231f20': palette.black,
  ffffff: palette.white,
  ffcb04: palette.yellow,
  '00a650': palette.green,
  '009bdf': palette.blue,
  b30075: palette.raspberry,
  f5821f: palette.orange,
  a7a9ac: palette.grey,
  aad7a4: palette.finchWest2014,
  ed1c24: palette.red,
  fff200: palette.safetyYellow,
  '0054a6': palette.safetyPartnerBlue,
}

export type Ink = 'rgb' | 'proof'
export function Paths({
  layers,
  colour,
  inkMode = 'rgb',
}: {
  layers: Layer[]
  colour?: string
  inkMode?: Ink
}) {
  const ink = (code: string) =>
    !code ? 'none' : colour || (inkMode === 'rgb' && inks[code]) || '#' + code
  return (
    <>
      {layers.map(([fill, path, even, stroke, width], index) => (
        <path
          key={index}
          fill={ink(fill)}
          d={path}
          fillRule={even ? 'evenodd' : 'nonzero'}
          stroke={stroke ? ink(stroke) : undefined}
          strokeWidth={width}
        />
      ))}
    </>
  )
}

type GraphicProps = {
  plate: Plate
  inkMode?: Ink
  size?: Size
  label?: string
  background?: boolean
  className?: string
  viewBox?: string
  colour?: string
}

/** Width is the entire illustrated module. Pass an empty label for decoration. */
export function Graphic({
  plate,
  size = 64,
  label = plate[0],
  inkMode = 'rgb',
  background = true,
  className,
  viewBox,
  colour,
}: GraphicProps) {
  const [, , height, dark, layers, width = 1000] = plate
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox={viewBox ?? '0 0 ' + width + ' ' + height}
      width={size}
      height={
        viewBox || height === width
          ? size
          : typeof size === 'number'
            ? (size * height) / width
            : undefined
      }
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={!label || undefined}
      focusable="false"
    >
      {background && !!dark && (
        <rect width={width} height={height} fill={inkMode === 'rgb' ? palette.black : '#231f20'} />
      )}
      <Paths layers={layers} inkMode={inkMode} colour={colour} />
    </svg>
  )
}
