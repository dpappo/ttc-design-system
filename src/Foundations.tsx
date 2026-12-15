import { Graphic } from '../library/Graphic'
import { core } from '../library/coreData'
import { useState } from 'react'
import { ArrowsLeftRightIcon, CheckIcon, CopyIcon } from '@phosphor-icons/react'
import {
  palette,
  semantic,
  spacing,
  Pictogram,
  pictograms,
  arrowCodes,
  symbolCodes,
  type SymbolName,
  Arrow,
  type Direction,
  LineBadge,
  type Line,
  lines,
  Select,
  TextField,
  StationTile,
  DirectionSign,
} from '../library'
import { directions } from './catalog'
import { Code, Download, Copy } from './util'
import { References } from './Research'

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)]
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05)
}
const colourOptions = { ...palette, ...semantic }
const plain = (key: string) => key.replace(/([A-Z])/g, ' $1').toLowerCase()
const token = (key: string) => '--ttc-' + plain(key).replaceAll(' ', '-')

function Contrast() {
  const [text, ink] = useState<string>(palette.white)
  const [background, fill] = useState<string>(palette.green)
  const ratio = contrast(text, background)
  const list = Object.entries(colourOptions)
    .filter(([key]) => key !== 'surface')
    .map(([key, v]) => (
      <option key={key} value={v}>
        {plain(key)} · {v}
      </option>
    ))
  return (
    <div className="contrast">
      <div className="compare">
        <Select label="Text colour" value={text} onChange={(e) => ink(e.target.value)}>
          {list}
        </Select>
        <button
          className="icon"
          aria-label="Swap colours"
          onClick={() => {
            ink(background)
            fill(text)
          }}
        >
          <ArrowsLeftRightIcon />
        </button>
        <Select label="Background" value={background} onChange={(e) => fill(e.target.value)}>
          {list}
        </Select>
      </div>
      <div
        className="contrast-example"
        style={{ color: text, background }}
        role="img"
        aria-label={'Colour sample, ' + text + ' on ' + background}
      >
        Bloor–Danforth
      </div>
      <p aria-live="polite">
        <strong>{ratio.toFixed(2)}:1</strong> ·{' '}
        {ratio >= 4.5
          ? 'Passes AA for normal and large text.'
          : ratio >= 3
            ? 'Passes AA for large text only.'
            : 'Below AA for both text sizes.'}
      </p>
    </div>
  )
}
function Swatches({ colours }: { colours: Record<string, string> }) {
  const [copied, set] = useState('')
  return (
    <div className="swatches">
      {Object.entries(colours).map(([k, v]) => (
        <button
          key={k}
          className="swatch"
          title={'Copy ' + v}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(v)
              set(k)
              setTimeout(() => set(''), 1600)
            } catch {
              window.prompt('Copy colour', v)
            }
          }}
        >
          <i style={{ background: v }} />
          <span>{plain(k)}</span>
          <code>
            {copied === k ? 'Copied' : v}
            {copied === k ? <CheckIcon /> : <CopyIcon />}
          </code>
        </button>
      ))}
    </div>
  )
}
export function Colours() {
  return (
    <>
      <section>
        <h2>Network colours</h2>
        <div className="line-samples">
          {Object.entries(lines).map(([n, item]) => (
            <div key={n}>
              <div style={{ background: item.colour }}>
                <LineBadge line={Number(n) as Line} ring size={47} />
              </div>
              <strong>{item.name}</strong>
              <Copy value={item.colour} label={item.colour} />
            </div>
          ))}
        </div>
        <p>
          The 2014 manual supplies the RGB values. The 2026 map supplies the line names and numbers. Grey
          now identifies Finch West, which appeared as green Line 7 in the early plans. Blue remains in
          the archive for Scarborough and in use for access information.
        </p>
      </section>
      <section>
        <h2>Signage palette</h2>
        <p>
          Choose a swatch to copy its hex value. Red identifies the operator, regulatory elements and
          surface service. The warmer black comes from the signage specifications.
        </p>
        <Swatches colours={palette} />
      </section>
      <section>
        <h2>Interface tokens</h2>
        <p>
          These screen values separate actions from transit information. Use action red for the primary
          button and a stronger blue for a focus outline. The values below are the light defaults.
        </p>
        <Swatches colours={semantic} />
        <Code
          heading="CSS"
          text={
            Object.entries(semantic)
              .map(([k, v]) => token(k) + ': ' + v + ';')
              .join('\n')
              .replace(/^/gm, '  ')
              .replace(/^/g, ':root {\n') + '\n}'
          }
        />
        <div className="buttons-row">
          <Download name="tokens.css">CSS variables</Download>
          <Download name="tokens.json">JSON tokens</Download>
        </div>
      </section>
      <section>
        <h2>Contrast checker</h2>
        <Contrast />
      </section>
      <section>
        <h2>References</h2>
        <References ids={['type', 'map', 'srt', 'access']} />
      </section>
    </>
  )
}
export function Typography() {
  const [text, write] = useState('Bloor–Yonge')
  const [size, resize] = useState(88)
  return (
    <>
      <section>
        <div className="tester">
          <div className="type-test" style={{ fontSize: 'min(' + size + 'px, 13cqw)' }}>
            {text || 'Bloor–Yonge'}
          </div>
          <div className="tester-fields">
            <TextField
              label="Specimen"
              value={text}
              maxLength={35}
              onChange={(e) => write(e.target.value)}
            />
            <label>
              Size · {size} px
              <input
                type="range"
                min={24}
                max={120}
                value={size}
                onChange={(e) => resize(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
        <h3>Station names</h3>
        <p>
          Look at the circular O, pointed A and long diagonal leg of the R. The 2014 manual names
          Bloor-Yonge for station identification. If Bloor-Yonge is unavailable, the kit uses Nick
          Matavka’s open-licensed Station, an independent interpretation. Its alphabet is capitals only.
          Numbers, punctuation and missing glyphs fall back to the system font.
        </p>
        <h3>Directions and reading text</h3>
        <p>
          The manual specifies Swiss 721 for wayfinding. Metrolinx describes a later shift to
          ClearviewADA on the Eglinton Crosstown while retaining heritage capitals on walls. This kit
          uses a local Swiss 721 when available, then Helvetica Neue, Helvetica and Arial. Web forms use
          Verdana or Tahoma as on TTC.ca.
        </p>
      </section>
      <section>
        <h2>Screen type scale</h2>
        <div className="type-rows">
          {[
            ['Station name', 'ST. GEORGE', 56, 400, 1.1],
            ['Page title', 'Station Tiles', 44, 700, 1.1],
            ['Section title', 'Service updates', 26, 700, 1.25],
            ['Heading', 'Eastbound', 19, 600, 1.25],
            ['Body', 'Take the elevator to the platform.', 16, 400, 1.6],
            ['Label', 'Stop number', 14, 500, 1.35],
          ].map(([role, sample, px, weight, leading]) => (
            <div key={role}>
              <div>
                <strong>{role}</strong>
                <small>
                  {px} px / {leading} · {weight}
                </small>
              </div>
              <div
                style={{ fontSize: 'min(' + px + 'px, 9cqw)', fontWeight: weight, lineHeight: leading }}
              >
                {sample}
              </div>
            </div>
          ))}
        </div>
        <p>
          Sizes are digital starting points. The wall component scales with its container. Let
          destination text wrap before abbreviating it.
        </p>
      </section>
      <section>
        <h2>References</h2>
        <References ids={['type', 'font', 'clark', 'cross']} />
      </section>
    </>
  )
}
export function Iconography() {
  return (
    <>
      <section>
        <h2>Transit symbols</h2>
        <p>
          <a href="#graphics/G-04">View all 397 pictograms</a> ·{' '}
          <a href="#graphics/G-01">View all 33 arrows</a>
        </p>
        <div className="glyphs">
          {Object.keys(pictograms).map((k) => (
            <a href={'#graphics/G-04-' + symbolCodes[k as SymbolName][0]} key={k}>
              <Pictogram symbol={k as SymbolName} size={68} />
              {k.replaceAll('-', ' ')}
            </a>
          ))}
        </div>
        <p>
          The solid head, open wheel and footrest follow G-04-A001. The elevator in A002 includes both a
          standing passenger and a seated passenger. Each symbol has a separate drawing for light
          backgrounds. <a href="#graphics/G-04-A">Inspect the access plates</a> or{' '}
          <a href="#graphics">browse all 600 entries</a>.
        </p>
        <Code text={'<Pictogram symbol="accessible" size={48} />'} />
      </section>
      <section>
        <h2>Direction</h2>
        <div className="glyphs arrows">
          {directions.map((d) => (
            <a href={'#graphics/G-01-A' + arrowCodes[d as Direction]} key={d}>
              <Arrow direction={d as Direction} size={58} />
              {d.replaceAll('-', ' ')}
            </a>
          ))}
        </div>
        <p>
          Anchor leftward, up and down arrows at the leading edge. Rightward arrows sit at the trailing
          edge. Stacking several equally important destinations under one direction only calls for one
          arrow.
        </p>
        <Code text={'<Arrow direction="up-right" size={40} />'} />
      </section>
      <section>
        <h2>Interface icons</h2>
        <p>
          Phosphor supplies interface actions in this guide. Use the G-01 and G-04 plates for transit
          information. Hide decorative icons beside a visible label. Give icon-only actions an accessible
          name and at least a 32 px hit area.
        </p>
      </section>
      <section>
        <h2>References</h2>
        <References ids={['symbols', 'general', 'arrows', 'modules', 'cross', 'icons']} />
      </section>
    </>
  )
}
export function Layout() {
  return (
    <>
      <section>
        <h2>The sign module</h2>
        <div className="sign-grid">
          <DirectionSign line={2} title="Westbound" detail="Towards Kipling" arrow="right" />
        </div>
        <p>
          The manual draws a line code within a 40 × 40 unit module. The outside diameter of its circle
          is 30 units, leaving 5 units on either side. Keep that breathing room when a circle meets a
          symbol. The screen component sizes the disc directly, leaving space to its parent.
        </p>
        <h3>Reading order</h3>
        <p>
          Put the arrow closest to the turn, followed by symbols and the destination. Right-align the
          group for a right turn. Start the smaller qualifier at the same text edge as the destination.
          Keep exit instructions in their own row.
        </p>
      </section>
      <section>
        <h2>Interface spacing</h2>
        <p>
          See the <a href="#manual">manual index</a> for the physical size table and sign schedule.
        </p>
        <p>
          Start with 4 px for screens. This scale is a digital convention, independent of fabrication
          dimensions.
        </p>
        <div className="space-list">
          {Object.entries(spacing).map(([name, value]) => (
            <div key={name}>
              <code>--ttc-space-{name}</code>
              <span>{value} px</span>
              <i style={{ width: value }} />
              <Copy value={'var(--ttc-space-' + name + ')'} />
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Adapting to width</h2>
        <p>
          In a wide layout, line diagrams read from left to right. On screens up to 680 px they run
          vertically, preserving the order and current stop. A tile field uses nine columns with
          half-height courses. Tile size responds to available width.
        </p>
        <h3>Shape and motion</h3>
        <p>
          Reserve circles for rail numbers. Surface route blocks can grow wider with the branch code. Use
          flat, square sign panels and restrained 5–9 px corners around screen controls. A switch changes
          over 150 ms and respects reduced motion.
        </p>
      </section>
      <section>
        <h2>References</h2>
        <References ids={['lineCodes', 'modules', 'wall']} />
      </section>
    </>
  )
}
export function Accessibility() {
  return (
    <>
      <section>
        <h2>Colour and contrast</h2>
        <p>
          WCAG 2.2 AA calls for 4.5:1 for normal text and 3:1 for large text. Large starts at 18 pt
          regular or 14 pt bold. Aim for at least 3:1 for essential control boundaries and informative
          graphics. Pair colour with a numeral, word or shape.
        </p>
        <Contrast />
        <p>
          The white numerals on green, orange and grey can fall below text contrast targets. The drawings
          retain the specified colours at every size. Repeat the line number and destination in
          high-contrast text nearby.
        </p>
      </section>
      <section>
        <h2>Keyboard and focus</h2>
        <p>
          Tab through the page in reading order. Use Space to toggle a preference and arrow keys to
          change tabs. Open a dialog, close it with Escape and verify focus returns to the trigger. Make
          sure the sticky header never covers the focused element.
        </p>
        <h3>Words that survive a change of format</h3>
        <p>
          Read “Line 2 eastbound towards Kennedy” without seeing the sign. A colour alone cannot do that
          job. State the actual service change in alert headings. Give every map a linear equivalent that
          names the transfer stations.
        </p>
        <h3>Check the setting</h3>
        <p>
          Review at 200% zoom and at a 320 CSS pixel viewport. Try reduced motion, high contrast and a
          screen reader. For a real station, test at actual reading distances with riders, including
          people with low vision. These examples provide no physical-sign certification.
        </p>
      </section>
      <section>
        <h2>References</h2>
        <References ids={['access', 'cross', 'travel']} />
      </section>
    </>
  )
}
export function Identity() {
  return (
    <>
      <section>
        <div className="logo-board">
          {['G-03-A003', 'G-03-A002'].map((n) => (
            <div key={n}>
              <Graphic plate={core[n]} size="100%" label="Toronto Transit Commission" />
            </div>
          ))}
        </div>
        <h2>Identifying the operator</h2>
        <p>
          The insignia combines interlocking initials, a rounded point and two horizontal wings. The 2014
          manual shows the red and white mark on white and black, particularly at entrances, on vehicles
          and at surface stops.
        </p>
        <h3>Placement in this guide</h3>
        <p>
          The header displays the full unmodified artwork, including its white outline. Use the intrinsic
          aspect ratio and avoid tightly cropping the wings. A line badge identifies a particular service
          within the system.
        </p>
        <h3>Use and attribution</h3>
        <p>
          The insignia appears here to identify the subject of an independent study. The{' '}
          <a href="#graphics/G-03-A">G-03-A plates</a> include the logo signatures and reverse versions.
          The kit grants no rights to represent your product as an official TTC service.
        </p>
      </section>
      <section>
        <h2>References</h2>
        <References ids={['standards', 'logo']} />
      </section>
    </>
  )
}
