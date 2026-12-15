import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DownloadSimpleIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'
import { Graphic, type Plate } from '../library/Graphic'
import { signTypes } from '../library/signTypes'
import { Code, Copy, Download, External } from './util'
import { manual } from './Research'
import { graphicIndex } from './graphicIndex'
import { asset } from './assets'
import './manual.css'

const families: Record<string, string> = {
  'G-01': 'Arrows',
  'G-02': 'Line codes',
  'G-03': 'All logos',
  'G-03-A': 'TTC logos',
  'G-03-B': 'Affiliated organizations',
  'G-03-C': 'Transit partners',
  'G-03-D': 'Landmarks and connections',
  'G-04': 'All pictograms',
  'G-04-A': 'Accessibility',
  'G-04-B': 'General pictograms',
  'G-04-C': 'Operations',
  'G-04-D': 'Regulatory, safety and caution',
  'G-04-E': 'Prohibitions',
  'G-04-F': 'Passenger assistance',
  'G-04-G': 'Priority seating',
  'G-06': 'Elevator buttons',
  'G-07': 'Text modules',
  'G-08': 'All surface modules',
  'G-08-A': 'Stop poles',
  'G-08-B': 'Bus bays and routes',
  'G-09': 'Emergency exits',
}
const pdf = (n: number) => manual + '#page=' + n
const printedCode = (key: string) => key.slice(0, 9)
const familyOf = (key: string) => families[key.slice(0, 6)] ?? families[key.slice(0, 4)]
const displayKey = (key: string) =>
  key.startsWith('G-04-D128') ? printedCode(key) + ' · ' + (key.endsWith('car') ? '1' : '2') : key
type Plates = Record<string, Plate>
let loaded: Plates | undefined
const pageSize = 30
function locator() {
  return location.hash.split('/')[1] || ''
}
function SearchField({
  label,
  value,
  update,
}: {
  label: string
  value: string
  update: (q: string) => void
}) {
  return (
    <label className="manual-search">
      <MagnifyingGlassIcon size={19} aria-hidden />
      <input
        aria-label={label}
        type="search"
        placeholder={label}
        value={value}
        onChange={(e) => update(e.target.value)}
      />
    </label>
  )
}

export function Graphics() {
  const [drawings, set] = useState<Plates | undefined>(loaded)
  const [error, fail] = useState(false)
  const [key, choose] = useState(locator)
  const [group, filter] = useState(() =>
    Object.hasOwn(families, key)
      ? key
      : Object.hasOwn(families, key.slice(0, 6))
        ? key.slice(0, 6)
        : Object.hasOwn(families, key.slice(0, 4))
          ? key.slice(0, 4)
          : '',
  )
  const [query, type] = useState('')
  const [requestedPage, go] = useState<number | null>(null)
  const [proof, setProof] = useState(false)
  const [size, resize] = useState(128)
  const [background, show] = useState(true)
  const preview = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!loaded)
      fetch(asset('graphics.json'))
        .then((response) => {
          if (!response.ok) throw new Error('Graphic plates unavailable')
          return response.json()
        })
        .then((data) => {
          loaded = data
          set(data)
        })
        .catch(() => fail(true))
  }, [])
  useEffect(() => {
    function visit() {
      const value = locator()
      if (Object.hasOwn(families, value) || !value) {
        filter(value)
        type('')
        go(0)
      }
      if (Object.hasOwn(graphicIndex, value)) {
        const sameList =
          value.startsWith(group) &&
          (!query ||
            (value + ' ' + graphicIndex[value] + ' ' + familyOf(value))
              .toLowerCase()
              .includes(query.trim().toLowerCase()))
        if (!sameList) {
          filter(Object.hasOwn(families, value.slice(0, 6)) ? value.slice(0, 6) : value.slice(0, 4))
          type('')
        }
        go(null)
      }
      choose(value)
      show(true)
    }
    window.addEventListener('hashchange', visit)
    return () => window.removeEventListener('hashchange', visit)
  }, [group, query])
  if (!drawings)
    return (
      <p role="status">
        {error ? 'Unable to open the collection. Reload the page to retry.' : 'Loading the plates…'}
      </p>
    )
  const all = Object.keys(drawings).filter((id) => id.startsWith('G-'))
  const search = query.toLowerCase().trim().split(/\s+/)
  const results = all.filter((id) => {
    const words = (id + ' ' + drawings[id][0] + ' ' + familyOf(id)).toLowerCase()
    return id.startsWith(group) && search.every((q) => words.includes(q))
  })
  const page = requestedPage ?? Math.max(0, Math.floor(results.indexOf(key) / pageSize))
  const current = all.includes(key) ? key : (results[page * pageSize] ?? 'G-04-A001')
  const plate = drawings[current]
  const [name, n, , dark] = plate
  const total = Math.ceil(results.length / pageSize)
  function clearSelection() {
    choose('')
    go(0)
    show(true)
    history.replaceState(null, '', '#graphics')
  }
  function move(delta: number) {
    choose('')
    history.replaceState(null, '', '#graphics')
    go(page + delta)
    list.current?.scrollIntoView({ block: 'start' })
  }
  function download() {
    const svg = preview.current!.querySelector('svg')!.cloneNode(true) as SVGElement
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = current + '.svg'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const snippet =
    "import { ManualGraphic } from 'ttc-ui/manual'\n\n<ManualGraphic code=\"" +
    current +
    '" size={' +
    size +
    '}' +
    (dark && !background ? ' background={false}' : '') +
    (proof ? ' inkMode="proof"' : '') +
    ' />'
  return (
    <>
      {key && !Object.hasOwn(families, key) && !all.includes(key) && (
        <p role="alert">No exact plate matches {key}. Search the index below.</p>
      )}
      <section className="plate-inspector">
        <div
          ref={preview}
          className={
            'plate-face' +
            (proof ? ' proof' : '') +
            (dark ? (background ? ' dark' : ' transparent') : '')
          }
        >
          <Graphic plate={plate} size={size} background={background} inkMode={proof ? 'proof' : 'rgb'} />
        </div>
        <div className="plate-info">
          <div>
            <code>{displayKey(current)}</code>
            <Copy label="Copy link" value={location.href.split('#')[0] + '#graphics/' + current} link />
          </div>
          <h2>{name}</h2>
          <p>
            {familyOf(current)} · <External href={pdf(n)}>Manual p. {n + 3}</External>
          </p>
          <div className="plate-tools">
            <label>
              Size{' '}
              <select value={size} onChange={(e) => resize(Number(e.target.value))}>
                {[16, 24, 32, 48, 64, 88, 128, 160, 192].map((s) => (
                  <option value={s} key={s}>
                    {s} px
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input type="checkbox" checked={proof} onChange={(e) => setProof(e.target.checked)} /> PDF
              colours
            </label>
            {!!dark && (
              <label>
                <input type="checkbox" checked={background} onChange={(e) => show(e.target.checked)} />{' '}
                Panel
              </label>
            )}
          </div>
          <button className="download" onClick={download}>
            <DownloadSimpleIcon size={18} aria-hidden />
            Download SVG
          </button>
        </div>
      </section>
      <Code text={snippet} />
      <section className="manual-browser">
        <div ref={list} className="section-head">
          <h2>Graphic elements</h2>
          <Download name="ttc-graphics.zip">Download SVG set</Download>
        </div>
        <div className="manual-filters">
          <SearchField
            label="Search by name or code"
            value={query}
            update={(v) => {
              type(v)
              clearSelection()
            }}
          />
          <select
            aria-label="Graphic family"
            value={group}
            onChange={(e) => {
              filter(e.target.value)
              clearSelection()
            }}
          >
            <option value="">All families</option>
            {Object.entries(families).map(([value, label]) => (
              <option key={value} value={value}>
                {label} ({all.filter((id) => id.startsWith(value)).length})
              </option>
            ))}
          </select>
        </div>
        <div className="plate-count">
          <span role="status">
            {results.length
              ? page * pageSize +
                1 +
                '–' +
                Math.min((page + 1) * pageSize, results.length) +
                ' of ' +
                results.length
              : 'No matches'}
          </span>
          {(group || query) && (
            <button
              onClick={() => {
                filter('')
                type('')
                clearSelection()
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        <div className="plate-grid">
          {results.slice(page * pageSize, (page + 1) * pageSize).map((id) => (
            <a
              key={id}
              href={'#graphics/' + id}
              aria-current={id === current ? 'true' : undefined}
              onClick={() => {
                if (current === id) window.scrollTo(0, 0)
              }}
            >
              <div className={'plate-face' + (drawings[id][3] ? ' dark' : '')}>
                <Graphic plate={drawings[id]} size={76} label="" />
              </div>
              <code>{displayKey(id)}</code>
              <span>{drawings[id][0]}</span>
            </a>
          ))}
        </div>
        {total > 1 && (
          <div className="plate-nav">
            <button
              className="icon"
              aria-label="Previous graphics"
              disabled={!page}
              onClick={() => move(-1)}
            >
              <ArrowLeftIcon />
            </button>
            Page {page + 1} of {total}
            <button
              className="icon"
              aria-label="Next graphics"
              disabled={page + 1 >= total}
              onClick={() => move(1)}
            >
              <ArrowRightIcon />
            </button>
          </div>
        )}
      </section>
      <section className="text-section">
        <h2>Assembled signs</h2>
        <p>
          The SVG archive also includes 15 complete examples from the route, typography and exit
          chapters. The sample names are library keys. The illustrated lettering is fixed.
        </p>
        {Object.entries(drawings)
          .filter(([id]) => !id.startsWith('G-'))
          .map(([id, plate]) => (
            <details key={id} className="assembled">
              <summary>{plate[0]}</summary>
              <Graphic plate={plate} size={720} />
              <External href={pdf(plate[1])}>Manual p. {plate[1] + 3}</External>
              <Code
                text={
                  "import { SignExample } from 'ttc-ui/manual'\n\n<SignExample name=\"" + id + '\" />'
                }
              />
            </details>
          ))}
      </section>
      <section className="text-section">
        <h2>Reading the drawings</h2>
        <p>
          Each file preserves one illustrated cell. Black panels include the surrounding space. Turn off
          Panel for a transparent field with the same alignment. The paths follow the PDF artwork. Sign
          colours use the RGB table in §2.4, so they can differ from the PDF preview inks. Select PDF
          colours to compare or download the original preview colours.
        </p>
        <p>
          The 2014 edition skips G-05 and several sequence numbers. It labels two drawings G-04-D128. Use{' '}
          <code>G-04-D128-car</code> or <code>G-04-D128-platform</code> to select one. Arrow names follow
          the pictured turns where captions conflict. The historical line proposals, destinations and
          logos are preserved as printed.
        </p>
        <p>
          These are independent study files. The TTC and partner organizations retain their respective
          marks. Use the <a href="#manual">manual index</a> to inspect the source, including planning and
          sign schedules.
        </p>
      </section>
    </>
  )
}

const topics: [number, string][] = [
  [1, 'Cover and revisions'],
  [5, 'Contents'],
  [8, 'Introduction and objectives'],
  [11, 'History of the signs'],
  [14, 'Updates and structure'],
  [16, 'Graphic elements'],
  [19, 'Logo and signatures'],
  [20, 'Typography'],
  [22, 'Primary, extended and partner colours'],
  [25, 'Line and route coding'],
  [26, 'Graphic codes and file naming'],
  [29, 'Module dimensions'],
  [30, 'Arrow grid and placement'],
  [32, 'Arrow plates'],
  [34, 'Line codes'],
  [36, 'Logos'],
  [40, 'Pictogram construction'],
  [42, 'Access'],
  [43, 'General symbols'],
  [46, 'Operations'],
  [48, 'Safety and caution'],
  [53, 'Prohibitions, assistance and seating'],
  [56, 'Lift controls'],
  [57, 'Text layouts'],
  [62, 'Poles, bays and routes'],
  [64, 'Emergency exits'],
  [68, 'Planning principles'],
  [72, 'Destinations, consistency and naming'],
  [75, 'Access and durability'],
  [78, 'Typical route'],
  [79, 'Interior station identity'],
  [80, 'Sign types, numbers and mounts'],
  [84, 'Sign schedule'],
  [87, 'Pylons and station identification'],
  [98, 'Platform tiles and ribbon'],
  [102, 'Room, door and stairwell signs'],
  [122, 'Washrooms and equipment numbers'],
  [131, 'Bus bays'],
  [140, 'Public notices and warnings'],
  [151, 'Regulatory signs'],
  [180, 'Markers, alarms and decals'],
  [195, 'Elevators and passenger assistance'],
  [212, 'Tactile directories and tags'],
  [218, 'Surface stops and routes'],
  [227, 'Map systems'],
  [235, 'Directional sign boxes'],
  [240, 'Appendix'],
  [242, 'References'],
  [243, 'Acronyms'],
  [244, 'Acknowledgements'],
]
const mounts: Record<string, string> = {
  F: 'Freestanding',
  S: 'Suspended',
  P: 'Projecting',
  W: 'Wall / surface',
}
const classes: Record<string, string> = {
  A: 'Identification',
  B: 'Regulatory',
  C: 'Operational',
  D: 'Directional',
  E: 'Temporary',
}
const dimensions = [
  [400, 300, 162, 215, 106, 71],
  [350, 262, 141, 188, 93, 62],
  [300, 225, 121, 161, 80, 53],
  [275, 206, 111, 148, 73, 49],
  [250, 187, 101, 134, 66, 44],
  [225, 169, 0, 121, 60, 40],
  [200, 150, 0, 107, 53, 35],
  [175, 131, 0, 94, 47, 31],
  [150, 112, 0, 81, 40, 27],
]
export function Manual() {
  const [query, type] = useState('')
  const [family, filter] = useState('')
  const [sheet, pick] = useState(1)
  const matches = Object.entries(signTypes).filter(
    ([id, [name, mount]]) =>
      id.startsWith(family) &&
      (id + ' ' + name + ' ' + mounts[mount]).toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <section className="text-section">
        <h2>September 2014 edition</h2>
        <p>
          Browse the <a href="#graphics/G-04-A001">600 digitized drawings</a> or open any of the 244
          sheets in the archived PDF. Sheet numbers follow the file. The printed page numbers skip ahead
          in several places.
        </p>
        <div className="manual-filters">
          <select aria-label="PDF sheet" value={sheet} onChange={(e) => pick(Number(e.target.value))}>
            {Array.from({ length: 244 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} · {topics.filter(([n]) => n <= i + 1).at(-1)![1]}
              </option>
            ))}
          </select>
          <External href={pdf(sheet)}>Open PDF sheet {sheet}</External>
        </div>
        <details className="topic-list">
          <summary>Browse all sections</summary>
          {topics.map(([n, t]) => (
            <External key={n} href={pdf(n)}>
              {n} · {t}
            </External>
          ))}
        </details>
      </section>
      <section className="manual-browser">
        <h2>Sign schedule</h2>
        <p>
          All 75 signs listed in §4.1.3. Links open the detail when available and the schedule where the
          archive has no separate sheet. The decal numbering shifts after B-10. Follow the subject on the
          linked drawing.
        </p>
        <div className="manual-filters">
          <SearchField label="Search name, code or mount" value={query} update={type} />
          <select aria-label="Sign category" value={family} onChange={(e) => filter(e.target.value)}>
            <option value="">All categories</option>
            {Object.entries(classes).map(([k, v]) => (
              <option value={k} key={k}>
                {k} · {v}
              </option>
            ))}
          </select>
        </div>
        <p role="status">{matches.length} of 75 signs</p>
        <div className="sign-schedule" tabIndex={0} role="region" aria-label="Matching signs">
          {matches.map(([id, [name, mount, faces, power, n]]) => (
            <div key={id}>
              <code>{id}</code>
              <div>
                <strong>{name}</strong>
                <small>
                  {mounts[mount]} · {faces} {faces === 1 ? 'face' : 'faces'} ·{' '}
                  {power ? 'Powered' : 'Unpowered'}
                </small>
              </div>
              <External href={pdf(n)}>
                {n >= 84 && n <= 86 ? 'List' : 'Detail'} {n}
              </External>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Module heights</h2>
        <p>
          Dimensions in millimetres from <External href={pdf(29)}>§2.6.3</External>. The final column
          applies to three-line copy and the small line in both mixed-size layouts. A dash marks an
          unlisted size.
        </p>
        <div
          className="sizes-table"
          tabIndex={0}
          role="region"
          aria-label="Module heights in millimetres"
        >
          <table>
            <thead>
              <tr>
                {['Module', 'Symbol', 'Station ID', 'Line ID', 'Two lines', 'Small text'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dimensions.map(([height, ...row]) => (
                <tr key={height}>
                  <th scope="row">{height}</th>
                  {row.map((v, i) => (
                    <td key={i}>{v || '–'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="text-section">
        <h2>Planning a route</h2>
        <p>
          Follow the <External href={pdf(78)}>illustrated journey</External> from entrance to platform.
          Identify the location, announce a turn before the decision point and confirm the destination
          after it. Use the same name along the path. Check the accessible route separately wherever it
          diverges.
        </p>
        <p>
          <External href={pdf(79)}>Platform identity</External> uses two reading heights. On a continuous
          track wall, the manual calls for at least six large names with 250 mm letters centred 1,500 mm
          above the platform. The 100 mm names sit at 2,775 mm, optionally in a 200 mm ribbon. Centre a
          small name above each large one. The minimums are 18 small names per track wall and 10 per
          platform wall.
        </p>
      </section>
    </>
  )
}
