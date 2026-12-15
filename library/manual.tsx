import { Graphic, type Size, type Ink } from './Graphic.js'
import { plates } from './graphicData.js'

export { plates }
export type { Plate } from './graphicData.js'

/** Keys match printed codes except G-04-D128-car and G-04-D128-platform. */
export function ManualGraphic({
  code,
  ...props
}: {
  code: string
  inkMode?: Ink
  size?: Size
  label?: string
  background?: boolean
  className?: string
}) {
  if (!Object.hasOwn(plates, code)) throw new RangeError('Unknown TTC graphic code ' + code)
  return <Graphic plate={plates[code]} {...props} />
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
