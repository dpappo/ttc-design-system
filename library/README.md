# TTC UI

An independent, unofficial React component library informed by Toronto transit design. For screen prototypes only. All arrivals, directions and alerts in the documentation are examples.

Use React 18.2+ or 19 and a bundler that supports CSS imports. Install the local archive with `npm install ./ttc-ui-1.0.0.tgz`. Import the stylesheet once.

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

The package ships ES modules, declarations, CSS, JSON and the unmodified Station font by Nick Matavka, licensed under the SIL Open Font License 1.1 (OFL.txt). The tokens are available as a named export and as ttc-ui/tokens.json or ttc-ui/tokens.css. Override --ttc-* on an ancestor to theme controls. Station and line swatches are separate from semantic screen tokens. Icons are from Phosphor (MIT). No official TTC artwork or photographs are part of the package.
