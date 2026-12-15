import { createElement, useState, type ElementType, type ReactNode } from 'react'
import * as kit from '../library'
import type { Page } from './catalog'

export type Values = Record<string, string | boolean | number>
export const stops = [
  { name: 'Bathurst' },
  { name: 'Spadina', transfer: 1 },
  { name: 'St. George', transfer: 1 },
  { name: 'Bay' },
  { name: 'Yonge', transfer: 1 },
]
const panels = [
  { label: 'Subway', content: 'Line 2 runs east to Kennedy and west to Kipling.' },
  { label: 'Streetcar', content: 'Follow the streetcar symbol to the loop.' },
  { label: 'Bus', content: 'Check the branch letter before boarding.' },
]
const alerts = {
  notice: ['Planned work', 'Check the posted schedule before travelling this weekend.'],
  delay: ['Longer waits', 'Allow extra travel time while trains run less often.'],
  closure: ['Service suspended', 'Follow the orange signs to the replacement buses.'],
}
const print = (v: unknown) => JSON.stringify(v, null, 2).replace(/"([A-Za-z]+)":/g, '$1:')
const prop = (k: string, v: unknown) =>
  k + '=' + (typeof v === 'string' && !/[<>"&{}]/.test(v) ? JSON.stringify(v) : '{' + print(v) + '}')
const quote = (text: string) => '{' + JSON.stringify(text) + '}'
const indent = (s: string, n = 2) => s.replace(/^/gm, ' '.repeat(n))
type Props = Record<string, unknown>

function Trigger({ label, ...props }: { label: string } & Parameters<typeof kit.Button>[0]) {
  const [saved, setSaved] = useState(false)
  return (
    <kit.Button {...props} onClick={() => setSaved(!saved)}>
      {saved ? 'Saved ✓' : label}
    </kit.Button>
  )
}
function Modal({ title }: { title: string }) {
  const [show, set] = useState(false)
  return (
    <>
      <kit.Button onClick={() => set(true)}>Open dialog</kit.Button>
      <kit.Dialog open={show} title={title} onClose={() => set(false)}>
        St. George connects Line 1 and Line 2.
      </kit.Dialog>
    </>
  )
}

export function example(page: Page, fields: Values) {
  const api = page.api!
  const props: Props = { ...fields }
  const remove = (...keys: string[]) => keys.forEach((k) => delete props[k])
  let child: ReactNode,
    content = '',
    state = '',
    custom = '',
    imports = api
  switch (api) {
    case 'StationTile':
      if (!fields.name) remove('name')
      break
    case 'LineDiagram':
      Object.assign(props, { line: 2, stops })
      break
    case 'StopMarker':
      props.routes =
        fields.mode === 'bus'
          ? [{ route: '29' }, { route: '929', service: 'express' }, { route: '329', service: 'night' }]
          : [{ route: '504A' }, { route: '504B' }, { route: '304', service: 'night' }]
      break
    case 'ArrivalBoard':
      remove('state')
      props.arrivals =
        fields.state === 'Empty'
          ? []
          : [
              {
                route: '504A',
                destination: 'Distillery Loop',
                minutes: fields.state === 'Unavailable' ? null : 0,
              },
              {
                route: '504B',
                destination: 'Broadview Station',
                minutes: fields.state === 'Unavailable' ? null : 6,
              },
            ]
      break
    case 'ServiceAlert': {
      const [title, message] = alerts[fields.level as keyof typeof alerts]
      props.title = title
      child = content = message
      break
    }
    case 'RadioGroup':
      props.options = [
        { value: 'time', label: 'Fastest trip' },
        { value: 'transfers', label: 'Fewest transfers' },
        { value: 'walk', label: 'Least walking' },
      ]
      props.defaultValue = 'time'
      break
    case 'TextArea':
      props.hint = 'Include the line or route and direction of travel.'
      break
    case 'TextField':
      props.hint = 'Enter a name as it appears on the map.'
      if (fields.error) props.error = 'Enter a station name to continue.'
      else remove('error')
      break
    case 'Select': {
      const choices = Object.entries(kit.lines).map(([key, line]) => [key, key + ' ' + line.name])
      child = choices.map(([k, title]) => (
        <option value={k} key={k}>
          {title}
        </option>
      ))
      content = choices
        .map(([k, title]) => '<option value="' + k + '">' + title + '</option>')
        .join('\n')
      break
    }
    case 'Accordion':
    case 'Tabs':
      props.items = panels
      if (api === 'Tabs') props.label = 'Travel modes'
      break
    case 'Button':
      remove('label')
      state = 'const [saved, setSaved] = useState(false)'
      custom =
        '<Button ' +
        Object.entries(props)
          .map(([k, v]) => prop(k, v))
          .join(' ') +
        ' onClick={() => setSaved(!saved)}>\n  {saved ? "Saved ✓" : ' +
        JSON.stringify(fields.label) +
        '}\n</Button>'
      break
    case 'Dialog':
      imports = 'Button, Dialog'
      state = 'const [show, setShow] = useState(false)'
      custom =
        '<>\n  <Button onClick={() => setShow(true)}>Open dialog</Button>\n  <Dialog open={show} title=' +
        quote(String(fields.title)) +
        ' onClose={() => setShow(false)}>\n    St. George connects Line 1 and Line 2.\n  </Dialog>\n</>'
      break
  }
  const attributes = Object.entries(props).map(([k, v]) => prop(k, v))
  const long = attributes.join(' ').length > 58
  const tag =
    '<' + api + (long ? '\n' + indent(attributes.join('\n')) + '\n' : ' ' + attributes.join(' '))
  const jsx =
    custom ||
    (content ? tag + '>\n' + indent(content) + '\n</' + api + '>' : tag + (long ? '/>' : ' />'))
  const code =
    (state ? "import { useState } from 'react'\n" : '') +
    'import { ' +
    imports +
    " } from 'ttc-ui'\nimport 'ttc-ui/styles.css'\n\nexport function Example() {\n" +
    (state ? '  ' + state + '\n' : '') +
    '  return (\n' +
    indent(jsx, 4) +
    '\n  )\n}'
  const Component = kit[api as keyof typeof kit] as ElementType
  const view =
    api === 'Button' ? (
      <Trigger key={String(fields.label)} label={String(fields.label)} {...props} />
    ) : api === 'Dialog' ? (
      <Modal title={String(fields.title)} />
    ) : (
      createElement(
        Component,
        { ...props, key: api === 'Tabs' ? Number(fields.defaultIndex) : api },
        child,
      )
    )
  return { code, view }
}
