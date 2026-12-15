# TTC UI

An independent, unofficial React component library informed by Toronto transit design. For screen prototypes only. All arrivals, directions and alerts in the documentation are examples.

Use React 18.2+ or 19 and a bundler that supports CSS imports. Install the local archive with `npm install ./ttc-ui-1.2.0.tgz`. Import the stylesheet once.

```tsx
import 'ttc-ui/styles.css'
import { StationTile, DirectionSign, Button } from 'ttc-ui'

export function Example() {
  return (
    <>
      <StationTile station="St. George" />
      <DirectionSign line={2} title="Eastbound" detail="Towards Kennedy" />
      <Button onClick={() => window.print()}>Print</Button>
    </>
  )
}
```

The package ships ES modules, declarations, CSS, JSON and the unmodified Station font by Nick Matavka, licensed under the SIL Open Font License 1.1 (OFL.txt). The tokens are available as a named export and as ttc-ui/tokens.json or ttc-ui/tokens.css. Override --ttc-* on an ancestor to theme controls. Station and line swatches are separate from semantic screen tokens.

## Manual artwork

Use the separate manual entry to render any of the 600 graphic elements, 289 sign faces or 15 fixed signs without a stylesheet.

```tsx
import { ManualGraphic, SignExample } from 'ttc-ui/manual'

export function Signs() {
  return (
    <>
      <ManualGraphic code="G-04-A001" size={96} />
      <ManualGraphic code="A-20-049" symbolOnly size={96} />
      <SignExample name="jane" size={560} />
    </>
  )
}
```

Use `inkMode="proof"` for PDF preview colours. The default uses TTC RGB values where specified. Pass `background={false}` to remove the dark field from a numbered graphic. G-04-D128 appears twice in the source. Use `G-04-D128-car` or `G-04-D128-platform`.

The [graphic library](https://dpappo.github.io/ttc-design-system/#graphics) links to each sheet of the [2014 TTC manual](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf). The SVG archive groups the 889 numbered drawings by family. It includes 15 assembled signs in `examples/` and 70 separate room icons in `room-symbols/`. To render the latter in React, pass `symbolOnly` on an A-20 sign. The hardware illustrations in `references/` are PNG files.

The React manual entry exports `plates`, `signExamples`, `signTypes`, `faceSizes`, `modules` and `mapSchedule`. In the ZIP, `index.json` maps each drawing to its file and source, with optional symbol and height/width in mm. The rows in `map-schedule.json` give station key, name, map code, direction and PDF sheet. The rows in `sign-types.json` give name, mount, face count, power flag and PDF sheet. Each `modules.json` row starts with the module and symbol heights in mm. The next four numbers give station, line, two-line and small x-heights in mm. The last four give the matching type sizes in points. Null means the manual leaves that size unspecified.

For editable signs, local Bloor-Yonge and Swiss 721 installations take precedence over fallbacks. Those two typefaces are not distributed.

Historical signage, marks and logos are included for reference. Rights in the original artwork remain with the respective owners. This study is unaffiliated with the TTC. See [source and fidelity notes](https://github.com/dpappo/ttc-design-system/blob/main/docs/fidelity.md) for limitations.
