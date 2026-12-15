import {
  TrainRegionalIcon,
  ArticleIcon,
  RadioButtonIcon,
  MonitorIcon,
  BookOpenIcon,
  PackageIcon,
  PaletteIcon,
  TextAaIcon,
  ShapesIcon,
  RulerIcon,
  PersonSimpleIcon,
  WallIcon,
  NumberCircleTwoIcon,
  SignpostIcon,
  ArrowSquareRightIcon,
  TrainIcon,
  BusIcon,
  MapTrifoldIcon,
  ClockIcon,
  WarningCircleIcon,
  HandPointingIcon,
  TextboxIcon,
  CheckSquareIcon,
  ToggleLeftIcon,
  CaretCircleDownIcon,
  RowsIcon,
  AppWindowIcon,
  ImagesIcon,
  BooksIcon,
  ArrowsOutCardinalIcon,
  TicketIcon,
  SquareSplitHorizontalIcon,
  TrafficSignIcon,
  IdentificationBadgeIcon,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import { stations, arrowCodes, symbolCodes } from '../library'

export const groups = ['Get started', 'Foundations', 'Components', 'Controls', 'Resources']
export type Control = {
  key: string
  label: string
  initial: string | boolean | number
  options?: readonly (string | number)[]
  limit?: number
}
export interface Page {
  slug: string
  title: string
  group: number
  icon: Icon
  intro: string
  api?: string
  fields?: Control[]
  usage?: string
  access?: string
  props?: string[][]
  refs?: string[]
  tags?: string
}
function section(
  slug: string,
  title: string,
  group: number,
  icon: Icon,
  intro: string,
  tags = '',
): Page {
  return { slug, title, group, icon, intro, tags }
}
const field = (
  key: string,
  label: string,
  initial: Control['initial'],
  options?: Control['options'],
  limit = 34,
): Control => ({ key, label, initial, options, limit })
const line = field('line', 'Line', 2, [1, 2, 4, 5, 6])
export const directions = Object.keys(arrowCodes)
const arrow = field('arrow', 'Arrow', 'left', directions)
const accessible = field('accessible', 'Accessible', true)
const disabled = field('disabled', 'Disabled', false)
const service = field('service', 'Service', 'regular', ['regular', 'night', 'express', 'limited'])
const accessProp = [
  'accessible',
  'boolean',
  'Show the blue access symbol only for a verified step-free path.',
]
const lineProp = ['line', '1 | 2 | 4 | 5 | 6', 'Selects a numbered circle and its colour.']
const arrowProp = ['arrow', 'Direction', 'A G-01 arrow. Rightward arrows trail the text.']
const serviceProp = ['service', 'Service', 'regular, night, express or limited. Defaults to regular.']
const disabledProp = ['disabled', 'boolean', 'Uses the native disabled state.']
const labelProp = ['label', 'string', 'A visible, programmatically linked name.']
const panels = ['items', 'Panel[]', 'Each item needs a label and React content.']
export const pages: Page[] = [
  section(
    'overview',
    'Overview',
    0,
    BookOpenIcon,
    'An independent guide to the visual language of the Toronto Transit Commission.',
    'introduction principles',
  ),
  section(
    'installation',
    'Installation',
    0,
    PackageIcon,
    'Add the React components and their styles to your project.',
    'download kit npm install code',
  ),
  section(
    'graphics',
    'Graphic library',
    1,
    ShapesIcon,
    'Browse 600 graphic elements and 289 numbered sign faces in the September 2014 TTC manual. Select a drawing to inspect it, copy the React example or save the SVG.',
    'icons pictograms arrows accessible transit buttons symbols directional G-04 G-01 svg',
  ),
  section(
    'manual',
    'Manual index',
    1,
    BooksIcon,
    'Find a sign by its TTC code, mounting type or purpose. Check the dimensions and open the original drawing.',
    'manual pages signs sheet schedule specification',
  ),
  section(
    'colour',
    'Colour',
    1,
    PaletteIcon,
    'Transit colours identify services. Interface colours guide actions and keep text readable.',
    'color palette tokens hex contrast',
  ),
  section(
    'typography',
    'Typography',
    1,
    TextAaIcon,
    'Geometric capitals identify a place. Mixed case guides the next decision.',
    'font lettering Bloor Yonge Swiss Station',
  ),
  section(
    'iconography',
    'Iconography',
    1,
    ShapesIcon,
    'Arrows give direction. Pictograms identify a service, vehicle or facility.',
    'symbols icons',
  ),
  section(
    'layout',
    'Spacing & layout',
    1,
    RulerIcon,
    'A modular grid keeps text, circles and arrows aligned across different sign sizes.',
    'geometry space sizes',
  ),
  section(
    'accessibility',
    'Accessibility',
    1,
    PersonSimpleIcon,
    'Make each message understandable without relying on colour, vision or a mouse.',
    'wcag focus keyboard contrast',
  ),
  {
    ...section(
      'station-tiles',
      'Station Tiles',
      2,
      WallIcon,
      'The tiled station names of Toronto’s subway, recreated as a customizable component.',
      'platform lettering ' + Object.keys(stations).join(' '),
    ),
    api: 'StationTile',
    fields: [
      field('station', 'Station', 'St. George', Object.keys(stations)),
      field('name', 'Custom text', '', undefined, 24),
      field('band', 'Trim band', true),
      field('texture', 'Texture', true),
    ],
    usage:
      'Use a tile wall to identify a station or open a station profile. Keep the name in one unbroken line across the grout. A narrower band repeats it, so the name is still visible above a crowd.',
    access:
      'The wall exposes one accessible name. Repeated lettering in the band is decorative. Pair this display treatment with a mixed-case heading when it introduces a page.',
    props: [
      ['station', 'Station', 'One of 27 historical Line 2 palettes. Defaults to St. George.'],
      ['name', 'string', 'Optional lettering override. An empty value restores the station name.'],
      ['band', 'boolean', 'Repeat the name in the contrasting trim. On by default.'],
      ['texture', 'boolean', 'Add glaze, surface grain and bevels. On by default.'],
      ['className', 'string', 'Style the frame without changing its label.'],
    ],
    refs: ['tileStudy', 'wall', 'font'],
  },
  {
    ...section(
      'line-badges',
      'Line Badges',
      2,
      NumberCircleTwoIcon,
      'Numbered circles identify subway and light rail lines across maps and signs.',
      'roundel bullet subway lines 1 2 4 5 6',
    ),
    api: 'LineBadge',
    fields: [
      line,
      field('size', 'Diameter', 80, [24, 32, 40, 56, 80, 112]),
      field('ring', 'White rim', false),
    ],
    usage:
      'Pair the circle with a destination or line name on first use. The rim separates a coloured disc from a dark fascia. The archive includes blue Line 3, which ended service in 2023.',
    access:
      'Every disc has a spoken line number. The printed colours stay fixed at all sizes. Several white numerals have limited contrast. Repeat the number and line name in high-contrast text nearby.',
    props: [
      lineProp,
      ['size', 'number', 'Diameter in CSS pixels. Defaults to 40.'],
      ['ring', 'boolean', 'Inset a white keyline for dark backgrounds.'],
    ],
    refs: ['lineCodes', 'map', 'srt'],
  },
  {
    ...section(
      'direction-signs',
      'Directional Signs',
      2,
      SignpostIcon,
      'Combine arrows, line badges and destinations on a high-contrast panel.',
      'wayfinding directions arrows',
    ),
    api: 'DirectionSign',
    fields: [
      line,
      field('title', 'Heading', 'Eastbound'),
      field('detail', 'Destination', 'Towards Kennedy'),
      arrow,
      accessible,
    ],
    usage:
      'Place the arrow at the edge it points to. Straight and downward arrows start the message. Keep the primary direction above its qualifier and use one arrow for destinations that share a path.',
    access:
      'Keep direction and destination in the text. The access symbol belongs to the specific path beside it. Verify the route before using it in a public application.',
    props: [
      lineProp,
      ['title', 'string', 'Primary direction or destination.'],
      ['detail', 'string', 'Optional second line.'],
      arrowProp,
      accessProp,
    ],
    refs: ['arrows', 'modules', 'spacing'],
  },
  {
    ...section(
      'exit-signs',
      'Exit Signs',
      2,
      ArrowSquareRightIcon,
      'Street directions and the green exit symbol occupy opposite ends of the sign.',
      'wayfinding direction street',
    ),
    api: 'ExitSign',
    fields: [
      field('street', 'Street', 'Yonge Street'),
      field('detail', 'Detail', ''),
      { ...arrow, initial: 'left', options: directions.slice(0, 8) },
      { ...accessible, initial: false },
    ],
    usage:
      'Name the street riders will reach. Add a side of the street or landmark when exits lead to different corners. The default reproduces the Yonge Street example in §2.16.4. Keep a blank module between the street name and emergency exit graphics.',
    access:
      'Always retain the word Exit. This is an illustrative wayfinding component for digital mockups. Building and emergency signage require separate review.',
    props: [
      ['street', 'string', 'Street or place reached by the exit.'],
      ['detail', 'string', 'Optional corner, side or landmark.'],
      arrowProp,
      accessProp,
    ],
    refs: ['exits', 'arrows', 'spacing'],
  },
  {
    ...section(
      'platform-headers',
      'Platform Headers',
      2,
      TrainIcon,
      'Station identification from the Jane example in §2.13.4.',
      'station sign header',
    ),
    api: 'PlatformHeader',
    fields: [
      field('name', 'Station name', 'Jane'),
      line,
      accessible,
      field('bus', 'Bus connection', true),
    ],
    usage:
      'The component retains its original API name. This identification panel places the TTC mark first and groups the access, line and bus symbols at the far edge.',
    access: 'Only show verified connections. Keep instructions in mixed case outside the header.',
    props: [
      ['name', 'string', 'Station name. Displayed in capitals.'],
      lineProp,
      accessProp,
      ['bus', 'boolean', 'Show a bus connection.'],
    ],
    refs: ['modules', 'cross', 'clark'],
  },
  {
    ...section(
      'route-badges',
      'Route Badges',
      2,
      TicketIcon,
      'Surface route numbers fit into compact blocks with distinct service treatments.',
      'bus streetcar express night',
    ),
    api: 'RouteBadge',
    fields: [field('route', 'Route', '504A', undefined, 6), service],
    usage:
      'Keep a branch letter attached to its number. The field, moon and asterisk follow G-08-A001 through A004. The moon identifies night service and an asterisk signals a service restriction.',
    access:
      'The accessible name includes the service class. Add a visible service name or restriction to the full route listing.',
    props: [['route', 'string', 'Preserve the full number and branch letter.'], serviceProp],
    refs: ['poles', 'poleDrawing', 'travel'],
  },
  {
    ...section(
      'stop-markers',
      'Stop Markers',
      2,
      BusIcon,
      'Stack a vehicle symbol, service badges and a stop ID in a narrow vertical sign.',
      'pole bus streetcar',
    ),
    api: 'StopMarker',
    fields: [
      field('mode', 'Mode', 'bus', ['bus', 'streetcar']),
      field('stop', 'Stop ID', '06825', undefined, 10),
      accessible,
    ],
    usage:
      'Read down the pole from the vehicle type to the service choices, then the stop code. Real poles span different generations. The red bands, 120 mm route plates, corner access mark and Next Vehicle panel follow the C-14 drawing. The stack shortens with the route count. The stop ID is a sample.',
    access:
      'Stop codes are strings so leading zeroes survive. Show accessibility only after checking the boarding location.',
    props: [
      ['mode', 'bus | streetcar', 'Vehicle symbol at the top.'],
      ['routes', 'RouteBadge props[]', 'Ordered routes sharing the stop.'],
      ['stop', 'string', 'Stop identifier printed below the routes.'],
      accessProp,
    ],
    refs: ['poles', 'poleDrawing', 'travel'],
  },
  {
    ...section(
      'destination-display',
      'Destination Displays',
      2,
      MonitorIcon,
      'Route numbers and destinations as seen through a vehicle’s front window.',
      'bus headsign amber LED streetcar rolls rollsign',
    ),
    api: 'DestinationDisplay',
    fields: [
      field('format', 'Display', 'led', ['led', 'rollsign']),
      field('route', 'Route', '29', undefined, 5),
      field('name', 'Route name', 'Dufferin', undefined, 18),
      field('destination', 'Destination', 'To Wilson Stn', undefined, 24),
    ],
    usage:
      'Keep the route number on the left. An amber display can carry a name and a destination on two lines. For a historic streetcar rollsign, try 501 and Humber with the destination field blank. The dot texture approximates the lit display on a screen.',
    access:
      'Both treatments use actual text. Keep a mixed-case destination near small previews. Avoid moving messages that require waiting for the next frame to read the route.',
    props: [
      ['route', 'string', 'Number and optional branch.'],
      ['name', 'string', 'Route name or historic terminal.'],
      ['destination', 'string', 'Optional second row.'],
      ['format', 'led | rollsign', 'Amber dots or white-on-black lettering.'],
    ],
    refs: ['dufferin', 'rollsign', 'streetcar'],
  },
  {
    ...section(
      'next-train',
      'Next Train',
      2,
      TrainRegionalIcon,
      'A two-line platform indicator inspired by Toronto’s mechanical destination signs.',
      'flip sign train destination',
    ),
    api: 'NextTrain',
    fields: [
      field('destination', 'Destination', 'Finch', undefined, 22),
      field('side', 'Platform side', 'right', ['left', 'right']),
    ],
    usage:
      'The top row stays fixed while the lower row identifies the terminal. Use an arrow when the platform serves two directions. A short terminal name works best on this compact face.',
    access:
      'The arrow includes a spoken direction. Keep a text alternative to the graphic and update the terminal without flashing or rotating the message.',
    props: [
      ['destination', 'string', 'Terminal served by the next train.'],
      ['side', 'left | right', 'Optional arrow at the corresponding edge.'],
    ],
    refs: ['flip', 'clark'],
  },
  {
    ...section(
      'line-diagrams',
      'Line Diagrams',
      2,
      MapTrifoldIcon,
      'An ordered strip of stops highlights the current location and connecting lines.',
      'map transfers interchange',
    ),
    api: 'LineDiagram',
    fields: [field('active', 'Current stop', 2, [0, 1, 2, 3, 4])],
    usage:
      'Arrange stops in travel order, even if the street geography bends. These five stops run east from Bathurst. Bay sits between St. George and the connection to Line 1 at Yonge.',
    access:
      'An ordered list retains the sequence. The current stop has a filled centre and aria-current. Use a vertical list where space is tight.',
    props: [
      lineProp,
      ['stops', 'Stop[]', 'Ordered names and optional transfer line numbers.'],
      ['active', 'number', 'Zero-based index of the current stop.'],
    ],
    refs: ['map', 'lineCodes', 'routesWeb'],
  },
  {
    ...section(
      'arrivals',
      'Arrival Boards',
      2,
      ClockIcon,
      'Align vehicle destinations and wait times so riders can compare departures.',
      'times timetable data',
    ),
    api: 'ArrivalBoard',
    fields: [
      field('heading', 'Heading', 'Next streetcars'),
      field('state', 'Data', 'Scheduled', ['Scheduled', 'Unavailable', 'Empty']),
    ],
    usage:
      'Use a shared time unit and put estimates on the right. Keep unavailable estimates distinct from an empty board. These fixtures have no live arrival feed.',
    access:
      'The section takes its name from the visible heading. Announce user-requested refreshes separately so regular updates do not interrupt reading.',
    props: [
      ['heading', 'string', 'Short title for the board.'],
      [
        'arrivals',
        'Arrival[]',
        'Pass route, destination and minutes. Zero means due. Null means unavailable.',
      ],
    ],
    refs: ['routesWeb', 'map'],
  },
  {
    ...section(
      'alerts',
      'Service Alerts',
      2,
      WarningCircleIcon,
      'Pair a service change with the next action a rider can take.',
      'notice warning closure delay',
    ),
    api: 'ServiceAlert',
    fields: [line, field('level', 'Level', 'delay', ['notice', 'delay', 'closure'])],
    usage:
      'Lead with the affected service and the problem. Follow with the affected segment and an alternative. All notices shown here are sample messages.',
    access:
      'Write the severity in the heading. The line code identifies the affected service. Reserve live announcements for new information that warrants interruption.',
    props: [
      ['line', 'Line', 'Optional affected service.'],
      ['level', 'notice | delay | closure', 'Sets the icon and rule.'],
      ['title', 'string', 'Short description of the change.'],
      ['children', 'ReactNode', 'Impact and next action.'],
    ],
    refs: ['alertsWeb', 'map', 'access'],
  },
  {
    ...section(
      'arrows',
      'Arrows',
      2,
      ArrowsOutCardinalIcon,
      'All 33 G-01 plates, including U-turns, compound turns and boxed arrows.',
    ),
    api: 'Arrow',
    fields: [{ ...arrow, key: 'direction' }, field('size', 'Size', 88, [24, 48, 64, 88])],
    usage:
      'Align an arrow with the first line it governs. Use a single arrow when several destinations share a direction. Compound turns follow their drawn path. The eight boxed arrows have a separate outline for light backgrounds.',
    access: 'The glyph includes a direction label. Use visible text for the place it leads to.',
    props: [
      ['direction', 'Direction', 'One of the 33 G-01 arrow names.'],
      ['size', 'number | string', 'Width and height. Defaults to 1em.'],
    ],
    refs: ['arrows'],
  },
  {
    ...section(
      'pictograms',
      'Pictograms',
      2,
      TrafficSignIcon,
      'A bounded symbol identifies a vehicle or accessible facility.',
    ),
    api: 'Pictogram',
    fields: [
      field('symbol', 'Symbol', 'accessible', Object.keys(symbolCodes)),
      field('surface', 'Background', 'dark', ['dark', 'light']),
      field('size', 'Size', 88, [24, 48, 64, 88]),
    ],
    usage:
      'Use one symbol for one concept. Place the label beside the symbol and keep its square silhouette clear. The dark and light variants follow separate G-04 drawings. Compare A001 with A101 for the extra dark rim.',
    access:
      'Each symbol is named for assistive technology. The blue accessibility field always includes a distinct glyph.',
    props: [
      [
        'symbol',
        'SymbolName',
        'One of 14 common paired symbols. For the complete set use ManualGraphic.',
      ],
      ['surface', 'dark | light', 'Select the drawing for the surrounding surface.'],
      ['size', 'number | string', 'Width and height. Defaults to 1em.'],
    ],
    refs: ['symbols', 'general', 'modules'],
  },
  {
    ...section(
      'buttons',
      'Buttons',
      3,
      HandPointingIcon,
      'Use a single red primary action for the next step.',
    ),
    api: 'Button',
    fields: [
      field('variant', 'Variant', 'primary', ['primary', 'secondary', 'sign']),
      field('label', 'Label', 'Save station'),
      disabled,
    ],
    usage:
      'Use a short verb and object. Secondary actions take an outline. The dark sign variant works beside a line colour that already carries meaning.',
    access:
      'A native button supports Space and Enter. Use an anchor for navigation. Disabled buttons cannot receive focus, so explain the reason nearby.',
    props: [
      ['variant', 'primary | secondary | sign', 'Sets the button treatment.'],
      ['children', 'ReactNode', 'Visible action label.'],
      disabledProp,
      ['…props', 'ButtonHTMLAttributes', 'Default type is button. Pass submit explicitly for a form.'],
    ],
    refs: ['web', 'access'],
  },
  {
    ...section(
      'text-fields',
      'Text Fields',
      3,
      TextboxIcon,
      'A persistent label keeps the meaning clear while the rider types.',
    ),
    api: 'TextField',
    fields: [field('label', 'Label', 'Station name'), field('error', 'Show error', false), disabled],
    usage:
      'Describe the expected input before the user types. Replace supporting text with a correction when validation fails.',
    access:
      'Hint and error text use aria-describedby. Validation also sets aria-invalid. Pass autoComplete when the field collects known personal information.',
    props: [
      labelProp,
      ['hint', 'string', 'Supporting information below the field.'],
      ['error', 'string', 'A specific correction, replacing hint.'],
      disabledProp,
      ['…props', 'InputHTMLAttributes', 'Native input attributes.'],
    ],
    refs: ['web', 'access'],
  },
  {
    ...section(
      'text-area',
      'Text Area',
      3,
      ArticleIcon,
      'Collect longer descriptions with a visible prompt and room to edit.',
    ),
    api: 'TextArea',
    fields: [field('label', 'Label', 'Trip feedback'), field('rows', 'Rows', 4, [3, 4, 6]), disabled],
    usage:
      'Ask for one kind of detail at a time. Set the starting height to match the expected response. Leave vertical resizing available.',
    access:
      'A native multiline field supports line breaks. Supply a meaningful label, persistent hint and specific error message when needed.',
    props: [
      labelProp,
      ['rows', 'number', 'Initial visible lines. Defaults to 4.'],
      ['hint / error', 'string', 'Supporting instructions or a correction.'],
      disabledProp,
      ['…props', 'TextareaHTMLAttributes', 'Native multiline input attributes.'],
    ],
    refs: ['web', 'access'],
  },
  {
    ...section(
      'radio-group',
      'Radio Group',
      3,
      RadioButtonIcon,
      'Make all choices visible when exactly one can apply.',
    ),
    api: 'RadioGroup',
    fields: [field('label', 'Label', 'Travel preference'), disabled],
    usage:
      'Use two to five short options with a shared question. Prefer a select for a long list. The value is the stable key saved by a form.',
    access:
      'A fieldset and legend give the choices a common name. Arrow keys move and select within a native radio group.',
    props: [
      labelProp,
      ['options', '{ value, label }[]', 'Each value and label is a string. Values must be unique.'],
      ['value / defaultValue', 'string', 'Controlled or initial selection.'],
      ['name', 'string', 'Shared form key. Generated if omitted.'],
      ['onChange', '(value: string) => void', 'Receives the selected value.'],
      disabledProp,
    ],
    refs: ['web', 'access'],
  },
  {
    ...section('select', 'Select', 3, CaretCircleDownIcon, 'Choose one option from a known list.'),
    api: 'Select',
    fields: [field('label', 'Label', 'Subway line'), disabled],
    usage:
      'Use a short, stable list. For larger sets such as all stations, offer search alongside selection.',
    access:
      'The native picker supports keyboard navigation and platform conventions. Put both the line number and name in the option text.',
    props: [
      labelProp,
      ['children', 'ReactNode', 'Native option or optgroup elements.'],
      ['hint / error', 'string', 'Optional supporting text. Errors take priority.'],
      disabledProp,
      ['…props', 'SelectHTMLAttributes', 'Native select attributes.'],
    ],
    refs: ['web', 'access'],
  },
  ...(['Checkbox', 'Switch'] as const).map((api, i) => ({
    ...section(
      api.toLowerCase(),
      api,
      3,
      i ? ToggleLeftIcon : CheckSquareIcon,
      i
        ? 'Apply a binary preference immediately.'
        : 'Let riders select independent options within a form.',
    ),
    api,
    fields: [field('label', 'Label', i ? 'Service notifications' : 'Accessible stops only'), disabled],
    usage: i
      ? 'TTC.ca uses a checked square for binary stop filters. The switch keeps that visual treatment and applies a preference immediately. The sliders in the preview toolbar belong to the documentation.'
      : 'Use a positive label. Keep unrelated selections independent and group related choices under a legend.',
    access:
      'Click anywhere on the label or press Space on the focused input. The checked state is exposed programmatically.',
    props: [
      labelProp,
      disabledProp,
      ['…props', 'InputHTMLAttributes', 'Pass checked and onChange, or defaultChecked.'],
    ],
    refs: ['web', 'access'],
  })),
  {
    ...section(
      'tabs',
      'Tabs',
      3,
      SquareSplitHorizontalIcon,
      'Switch between related views without leaving the current page.',
    ),
    api: 'Tabs',
    fields: [field('defaultIndex', 'Initial tab', 0, [0, 1, 2])],
    usage:
      'The red selected tab and grey neighbours follow TTC.ca Service Alerts. Give each tab a concise and unique name. Keep related information in the same position in every panel.',
    access:
      'Use Left and Right arrows to move through tabs. Home and End move to the first and last tabs. Tab moves into the selected panel.',
    props: [
      ['label', 'string', 'Accessible name for the tab list.'],
      panels,
      ['defaultIndex', 'number', 'Initial zero-based active tab.'],
    ],
    refs: ['alertsWeb', 'access'],
  },
  {
    ...section(
      'accordion',
      'Accordion',
      3,
      RowsIcon,
      'Reveal supporting details while keeping the main route visible.',
    ),
    api: 'Accordion',
    fields: [],
    usage:
      'Use specific headings that still make sense with every section closed. Keep essential disruption information visible above the accordion.',
    access:
      'Each summary is a native disclosure. Enter and Space toggle it. Several panels can stay open for comparison.',
    props: [panels],
    refs: ['web', 'access'],
  },
  {
    ...section(
      'dialog',
      'Dialog',
      3,
      AppWindowIcon,
      'Focus attention on a short, self-contained decision.',
    ),
    api: 'Dialog',
    fields: [field('title', 'Title', 'Station details')],
    usage:
      'The red heading and white close control come from the TTC.ca search overlay. The native dialog adds focus management. Keep the task brief and return to the original control after closing.',
    access:
      'Uses a native modal dialog. Escape dismisses the example and focus returns to the trigger. Use the onClose handler to update your state.',
    props: [
      ['title', 'string', 'Visible and accessible dialog title.'],
      ['open', 'boolean', 'Controlled visibility.'],
      ['onClose', '() => void', 'Request to dismiss.'],
      ['children', 'ReactNode', 'Dialog body and actions.'],
      ['className', 'string', 'Optional outer dialog class.'],
    ],
    refs: ['web', 'access'],
  },
  section(
    'photographs',
    'Photo archive',
    4,
    ImagesIcon,
    'Ten photographs of Toronto transit details, with notes on what each one contributes.',
    'photos reference station gallery',
  ),
  section(
    'sources',
    'Sources & credits',
    4,
    BooksIcon,
    'The documents, photographs and type studies behind this independent library.',
    'research licence history bibliography',
  ),
  section(
    'identity',
    'TTC insignia',
    1,
    IdentificationBadgeIcon,
    'The winged mark identifies the transit operator at a distance.',
    'brand logo',
  ),
]
export const getPage = (id: string) =>
  pages.find((p) => p.slug === id.split('/')[0]) ?? pages.find((p) => p.slug === 'station-tiles')!
export const ordered = groups.flatMap((_, i) => pages.filter((page) => page.group === i))
