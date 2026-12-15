import { useState, useRef } from 'react'
import {
  ArrowsOutSimpleIcon,
  ArrowCounterClockwiseIcon,
  CodeIcon,
  EyeIcon,
  CaretDownIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ShuffleIcon,
  CheckIcon,
} from '@phosphor-icons/react'
import {
  Dialog,
  StationTile,
  stations,
  type Station,
  Switch,
  LineBadge,
  lines,
  type Line,
} from '../library'
import type { Page } from './catalog'
import { Code } from './util'
import { example, stops, type Values } from './examples'
import { References, Photos } from './Research'

const options = Object.keys(stations) as Station[]
const curated: Station[] = [
  'Bathurst',
  'Christie',
  'Spadina',
  'Ossington',
  'Chester',
  'Main Street',
  'Bay',
  'Royal York',
  'Dufferin',
  'Old Mill',
  'Lansdowne',
  'St. George',
  'Coxwell',
  'Castle Frank',
  'Broadview',
  'Woodbine',
  'Sherbourne',
  'Victoria Park',
  'Jane',
  'Keele',
  'Dundas West',
  'Pape',
  'Greenwood',
  'Yonge',
  'High Park',
  'Donlands',
  'Runnymede',
]
const defaultFields = (page: Page): Values =>
  Object.fromEntries(page.fields!.map((f) => [f.key, f.initial]))
const capital = (v: string | number) =>
  v === 'led' ? 'LED' : String(v).charAt(0).toUpperCase() + String(v).slice(1)
const destinations: Record<number, string[]> = {
  1: ['Northbound', 'Towards Finch'],
  2: ['Eastbound', 'Towards Kennedy'],
  4: ['Eastbound', 'Towards Don Mills'],
  5: ['Eastbound', 'Towards Kennedy'],
  6: ['Eastbound', 'Towards Finch West'],
}
export function Playground({ page }: { page: Page }) {
  const [values, set] = useState(() => defaultFields(page))
  const [codeMode, showCode] = useState(false)
  const [expanded, expand] = useState(false)
  const [resetCounter, reset] = useState(0)
  const [variantIndex, updateIndex] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const { code, view } = example(page, values)
  const isTile = page.api === 'StationTile'
  const update = (key: string, value: Values[string]) => {
    const revised = { ...values, [key]: value }
    if (key === 'station') revised.name = ''
    if (key === 'line' && page.api === 'DirectionSign') {
      const [title, detail] = destinations[Number(value)]
      Object.assign(revised, { title, detail })
    }
    set(revised)
  }
  const choose = (station: string) => {
    update('station', station)
    showCode(false)
    if (wrap.current && wrap.current.getBoundingClientRect().top < 60)
      wrap.current.scrollIntoView({ block: 'start' })
  }
  const stage = (
    <div
      key={resetCounter}
      className={
        'stage ' +
        page.slug +
        (values.ring
          ? ' dark-stage'
          : values.surface === 'light' || String(values.direction).startsWith('boxed-')
            ? ' light-stage'
            : '')
      }
    >
      <div className="sample">{view}</div>
    </div>
  )
  const controls = page.fields?.length ? (
    <div className={'controls' + (isTile ? ' tile-controls' : '')}>
      {page.fields.map(({ key, label, initial, options, limit }) => {
        const value = values[key]
        if (typeof value === 'boolean')
          return (
            <Switch
              label={label}
              key={key}
              checked={value}
              onChange={(e) => update(key, e.target.checked)}
            />
          )
        const withBadge = key === 'station' || key === 'line'
        return (
          <label className={'control control-' + key} key={key}>
            <span>{label}</span>
            {options ? (
              <span className={'selectbox' + (withBadge ? ' with-badge' : '')}>
                {withBadge && <LineBadge line={key === 'station' ? 2 : (value as Line)} size={21} />}
                <select
                  value={value}
                  onChange={(e) =>
                    update(key, typeof initial === 'number' ? Number(e.target.value) : e.target.value)
                  }
                >
                  {options.map((v) => (
                    <option key={v} value={v}>
                      {key === 'line'
                        ? lines[v as Line].name
                        : key === 'active'
                          ? stops[Number(v)].name
                          : key === 'defaultIndex'
                            ? ['Subway', 'Streetcar', 'Bus'][Number(v)]
                            : capital(v)}
                    </option>
                  ))}
                </select>
                <CaretDownIcon size={14} weight="bold" aria-hidden />
              </span>
            ) : (
              <input
                value={value}
                placeholder={isTile ? String(values.station) : label}
                onChange={(e) => update(key, e.target.value)}
                maxLength={limit}
              />
            )}
          </label>
        )
      })}
    </div>
  ) : null
  const variants = Array.from({ length: 4 }, (_, n) => curated[(variantIndex + n) % curated.length])
  const move = (n: number) => updateIndex((variantIndex + curated.length + n) % curated.length)
  return (
    <>
      <div className="playground" ref={wrap}>
        <div className="preview-bar">
          <div className="preview-tabs">
            <button aria-pressed={!codeMode} onClick={() => showCode(false)}>
              <EyeIcon size={18} aria-hidden />
              Preview
            </button>
            <button aria-pressed={codeMode} onClick={() => showCode(true)}>
              <CodeIcon size={19} aria-hidden />
              Code
            </button>
          </div>
          <div className="tools">
            {isTile && (
              <button
                className="icon"
                aria-label="Random station"
                title="Random station"
                onClick={() => {
                  const other = options.filter((v) => v !== values.station)
                  update('station', other[Math.floor(Math.random() * other.length)])
                }}
              >
                <ShuffleIcon />
              </button>
            )}
            <button
              className="icon"
              aria-label="Reset preview"
              title="Reset preview"
              onClick={() => {
                set(defaultFields(page))
                reset((x) => x + 1)
              }}
            >
              <ArrowCounterClockwiseIcon />
            </button>
            <button
              className="icon"
              aria-label="Expand preview"
              title="Expand preview"
              onClick={() => expand(true)}
            >
              <ArrowsOutSimpleIcon />
            </button>
          </div>
        </div>
        <div className="preview-body">
          {codeMode ? <Code text={code} /> : stage}
          {controls}
        </div>
      </div>
      <Dialog open={expanded} title={page.title} className="expanded" onClose={() => expand(false)}>
        {expanded && (
          <div className="preview-body">
            {stage}
            {controls}
          </div>
        )}
      </Dialog>
      {isTile && (
        <section className="variants">
          <div className="section-head">
            <h2>Station variants</h2>
            <div>
              <button className="icon" onClick={() => move(-4)} aria-label="Previous variants">
                <ArrowLeftIcon />
              </button>
              <button className="icon" onClick={() => move(4)} aria-label="Next variants">
                <ArrowRightIcon />
              </button>
            </div>
          </div>
          <div className="variant-grid" aria-live="polite">
            {variants.map((station) => (
              <button
                key={station}
                onClick={() => choose(station)}
                aria-pressed={values.station === station}
              >
                <StationTile station={station} />
                <span>
                  {station}
                  {station === values.station && <CheckIcon weight="bold" />}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
      {page.api === 'LineBadge' && (
        <section>
          <h2>Network</h2>
          <div className="line-row">
            {Object.entries(lines).map(([n, line]) => (
              <button key={n} onClick={() => update('line', Number(n))}>
                <LineBadge line={Number(n) as Line} />
                {line.name}
              </button>
            ))}
          </div>
        </section>
      )}
      <section className="text-section">
        <h2>Usage</h2>
        {page.api === 'Pictogram' && (
          <p>
            <a href="#graphics/G-04">Browse all 397 pictograms and variants</a>
          </p>
        )}
        {page.api === 'Arrow' && (
          <p>
            <a href="#graphics/G-01">Compare all 33 arrow drawings</a>
          </p>
        )}
        <p>{page.usage}</p>
        {isTile && (
          <p>
            The pale field and darker trim follow the original Bloor–Danforth colour sequences. Our 27
            presets omit Warden and Islington’s special terminal finishes. Colours approximate the
            historical schemes, including stations that have since been renovated.
          </p>
        )}
        <h3>Accessibility</h3>
        <p>{page.access}</p>
      </section>
      <section>
        <h2>Props</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {page.props!.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">
                    <code>{row[0]}</code>
                  </th>
                  <td>
                    <code>{row[1]}</code>
                  </td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {isTile && (
        <section>
          <div className="section-head">
            <h2>On the platform</h2>
            <a className="more" href="#photographs">
              Photo archive <ArrowRightIcon />
            </a>
          </div>
          <Photos subset={[0, 1, 2]} />
        </section>
      )}
      <section>
        <h2>References</h2>
        <References ids={page.refs} />
      </section>
    </>
  )
}
