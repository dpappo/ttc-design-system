/** RGB values in TTC Wayfinding Standards (2014), printed pages 25–26. */
export const palette = {
  red: '#DA251D',
  yellow: '#F8C300',
  green: '#00923F',
  blue: '#0082C9',
  raspberry: '#A21A68',
  orange: '#E77817',
  grey: '#969594',
  black: '#1F1A17',
  darkGrey: '#605D5C',
  lightGrey: '#DEDEDD',
  white: '#FFFFFF',
} as const

export const lines = {
  1: {
    name: 'Yonge–University',
    colour: palette.yellow,
    ink: '#151515',
    directions: ['Northbound', 'Southbound'],
  },
  2: {
    name: 'Bloor–Danforth',
    colour: palette.green,
    ink: palette.white,
    directions: ['Eastbound', 'Westbound'],
  },
  4: {
    name: 'Sheppard',
    colour: palette.raspberry,
    ink: palette.white,
    directions: ['Eastbound', 'Westbound'],
  },
  5: {
    name: 'Eglinton',
    colour: palette.orange,
    ink: '#151515',
    directions: ['Eastbound', 'Westbound'],
  },
  6: {
    name: 'Finch West',
    colour: palette.grey,
    ink: '#151515',
    directions: ['Eastbound', 'Westbound'],
  },
} as const
export type Line = keyof typeof lines
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, section: 48 } as const
export const semantic = {
  surface: '#FFFFFF',
  ink: '#171717',
  secondary: '#575757',
  rule: '#DCDCDC',
  control: '#858585',
  action: '#CC201B',
  hover: '#A61712',
  focus: '#006CAF',
  muted: '#F4F4F4',
  information: '#0067A4',
  notice: '#FFCB27',
} as const
export const typography = {
  station: 'Station, Futura, sans-serif',
  sans: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  mono: '"SFMono-Regular", Consolas, monospace',
} as const

/** Interpretations of the original Line 2 tile families as documented by Chew & Bur.
 * The pairs describe historical schemes and do not track subsequent renovations. */
export const tileColours = {
  mint: '#BDDAC9',
  ivory: '#F4E6C2',
  pearl: '#E2E2DB',
  white: '#F2F0E8',
  peach: '#ECC6AD',
  green: '#205C48',
  blue: '#354E68',
  black: '#272726',
  red: '#763630',
} as const
export const stations = {
  Bathurst: ['pearl', 'blue'],
  Bay: ['white', 'green'],
  Broadview: ['white', 'black'],
  'Castle Frank': ['peach', 'red'],
  Chester: ['mint', 'blue'],
  Christie: ['peach', 'green'],
  Coxwell: ['white', 'blue'],
  Donlands: ['pearl', 'red'],
  Dufferin: ['mint', 'black'],
  'Dundas West': ['pearl', 'green'],
  Greenwood: ['peach', 'black'],
  'High Park': ['white', 'black'],
  Jane: ['ivory', 'green'],
  Keele: ['peach', 'red'],
  Lansdowne: ['ivory', 'blue'],
  'Main Street': ['ivory', 'red'],
  'Old Mill': ['pearl', 'red'],
  Ossington: ['white', 'red'],
  Pape: ['ivory', 'green'],
  'Royal York': ['peach', 'black'],
  Runnymede: ['mint', 'blue'],
  Sherbourne: ['pearl', 'green'],
  Spadina: ['ivory', 'black'],
  'St. George': ['mint', 'green'],
  'Victoria Park': ['pearl', 'black'],
  Woodbine: ['mint', 'green'],
  Yonge: ['ivory', 'blue'],
} as const
export type Station = keyof typeof stations
export const tokens = { palette, semantic, spacing, typography, tileColours, lines, stations } as const
