# TTC UI

An independent, unofficial React component library informed by Toronto transit design. For screen prototypes only. All arrivals, directions and alerts in the documentation are examples.

Use React 18.2+ or 19 and a bundler that supports CSS imports. Install the local archive with `npm install ./ttc-ui-1.1.0.tgz`. Import the stylesheet once.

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

Use the separate manual entry to render any of the 600 numbered graphics or 15 fixed signs without a stylesheet.

```tsx
import { ManualGraphic, SignExample } from 'ttc-ui/manual'

export function Signs() {
  return (
    <>
      <ManualGraphic code="G-04-A001" size={96} />
      <SignExample name="jane" size={560} />
    </>
  )
}
```

Use `inkMode="proof"` for PDF preview colours. The default uses TTC RGB values where specified. Pass `background={false}` to remove the dark field from a numbered graphic. G-04-D128 appears twice in the source. Use `G-04-D128-car` or `G-04-D128-platform`.

The [graphic library](https://dpappo.github.io/ttc-design-system/#graphics) links to each sheet of the [2014 TTC manual](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf). The SVG archive contains one folder per family plus an examples folder and JSON indexes. The React manual entry exports `plates`, `signExamples` and `signTypes`. For editable signs, local Bloor-Yonge and Swiss 721 installations take precedence over fallbacks. Those two typefaces are not distributed.

Historical signage, marks and logos are included for reference. Rights in the original artwork remain with the respective owners. This study is unaffiliated with the TTC. See [source and fidelity notes](https://github.com/dpappo/ttc-design-system/blob/main/docs/fidelity.md) for limitations.
