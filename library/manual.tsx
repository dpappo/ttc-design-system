import { Graphic, type Size, type Ink } from './Graphic.js'
import { roomLayers } from './sheetData.js'
export { mapSchedule, faceSizes } from './sheetData.js'
import { plates } from './graphicData.js'

export { plates }
export type { Plate } from './graphicData.js'

/** Keys match printed codes except G-04-D128-car and G-04-D128-platform. */
export function ManualGraphic({
  code,
  symbolOnly = false,
  ...props
}: {
  code: string
  /** Crop the pictogram above the caption on an A-20 room sign. */
  symbolOnly?: boolean
  inkMode?: Ink
  size?: Size
  label?: string
  background?: boolean
  className?: string
}) {
  if (!Object.hasOwn(plates, code)) throw new RangeError('Unknown TTC graphic code ' + code)
  const plate = plates[code]
  if (!symbolOnly) return <Graphic plate={plate} {...props} />
  if (!Object.hasOwn(roomLayers, code)) throw new RangeError('Expected an A-20 room sign')
  const [name, page, , , paths, width = 1000] = plate
  return <Graphic plate={[name, page, width, 0, paths.slice(-roomLayers[code]), width]} {...props} />
}
export * from './signTypes.js'

import { signExamples } from './exampleData.js'
export { signExamples }
export function SignExample({
  name,
  size = 560,
  inkMode,
}: {
  name: string
  size?: Size
  inkMode?: Ink
}) {
  if (!Object.hasOwn(signExamples, name)) throw new RangeError('Unknown example ' + name)
  return <Graphic plate={signExamples[name]} size={size} inkMode={inkMode} />
}

export { modules } from './modules.js'
