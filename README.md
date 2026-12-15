# TTC Design System

An independent React library and illustrated guide to Toronto transit design. Explore **24 components**, try **27 historic station palettes**, and compare the results with annotated photographs from the network.

[**Explore the live library**](https://dpappo.github.io/ttc-design-system/) · [Download the offline kit](https://dpappo.github.io/ttc-design-system/ttc-design-system.zip) · [View the photo archive](https://dpappo.github.io/ttc-design-system/#photographs) · [Browse the research](https://dpappo.github.io/ttc-design-system/#sources)

[![The Station Tiles playground with a mint St. George wall and four additional station palettes](docs/station-tiles.png)](https://dpappo.github.io/ttc-design-system/#station-tiles)

Start with [Station Tiles](https://dpappo.github.io/ttc-design-system/#station-tiles). Switch from St. George to Christie, type your own name, then turn off the glaze to see the underlying grid. Open **Code** to copy the React example with your settings. Press **⌘ K** or **Ctrl K** to jump to another component.

This is an unofficial study of the Toronto Transit Commission’s visual language. It has no affiliation with the TTC. Service messages, arrival times, signs and directions are illustrative. Use the [TTC’s own tools](https://www.ttc.ca/) for travel information.

## Use it in a React project

Install the compiled package directly from GitHub Pages. It supports React 18.2 and 19, includes TypeScript declarations, and resolves Phosphor Icons as a dependency.

```sh
npm install https://dpappo.github.io/ttc-design-system/ttc-ui-1.0.0.tgz
```

Import the stylesheet once in your application. The Station font loads from the package.

```tsx
import 'ttc-ui/styles.css'
import { DirectionSign, StationTile } from 'ttc-ui'

export function Bathurst() {
  return (
    <section aria-label="Bathurst station">
      <StationTile station="Bathurst" />
      <DirectionSign line={2} title="Eastbound" detail="Towards Kennedy" arrow="left" accessible />
    </section>
  )
}
```

[![Line 2 eastbound towards Kennedy with an accessible route to the left](docs/direction-signs.png)](https://dpappo.github.io/ttc-design-system/#direction-signs)

**Working offline?** Extract the [full kit](https://dpappo.github.io/ttc-design-system/ttc-design-system.zip) and open `TTC Design System.html` in a browser. It embeds the examples, photographs, typeface and downloads. To install from the kit, keep the package archive intact and run `npm install ./ttc-ui-1.0.0.tgz` from the folder containing it.

## Find a component

| Use case                  | Components                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Station identity          | [StationTile](https://dpappo.github.io/ttc-design-system/#station-tiles), [PlatformHeader](https://dpappo.github.io/ttc-design-system/#platform-headers)                                                                                                                                                                                                                                                                                                                    |
| Wayfinding                | [DirectionSign](https://dpappo.github.io/ttc-design-system/#direction-signs), [ExitSign](https://dpappo.github.io/ttc-design-system/#exit-signs), [Pictogram](https://dpappo.github.io/ttc-design-system/#pictograms), [Arrow](https://dpappo.github.io/ttc-design-system/#arrows)                                                                                                                                                                                          |
| Lines and stops           | [LineBadge](https://dpappo.github.io/ttc-design-system/#line-badges), [RouteBadge](https://dpappo.github.io/ttc-design-system/#route-badges), [StopMarker](https://dpappo.github.io/ttc-design-system/#stop-markers), [LineDiagram](https://dpappo.github.io/ttc-design-system/#line-diagrams)                                                                                                                                                                              |
| Passenger information     | [DestinationDisplay](https://dpappo.github.io/ttc-design-system/#destination-display), [NextTrain](https://dpappo.github.io/ttc-design-system/#next-train), [ArrivalBoard](https://dpappo.github.io/ttc-design-system/#arrivals), [ServiceAlert](https://dpappo.github.io/ttc-design-system/#alerts)                                                                                                                                                                        |
| Actions and forms         | [Button](https://dpappo.github.io/ttc-design-system/#buttons), [TextField](https://dpappo.github.io/ttc-design-system/#text-fields), [TextArea](https://dpappo.github.io/ttc-design-system/#text-area), [RadioGroup](https://dpappo.github.io/ttc-design-system/#radio-group), [Select](https://dpappo.github.io/ttc-design-system/#select), [Checkbox](https://dpappo.github.io/ttc-design-system/#checkbox), [Switch](https://dpappo.github.io/ttc-design-system/#switch) |
| Navigation and disclosure | [Tabs](https://dpappo.github.io/ttc-design-system/#tabs), [Accordion](https://dpappo.github.io/ttc-design-system/#accordion), [Dialog](https://dpappo.github.io/ttc-design-system/#dialog)                                                                                                                                                                                                                                                                                  |

[![An exit panel for the north side of Bloor Street West](docs/exit-signs.png)](https://dpappo.github.io/ttc-design-system/#exit-signs)

## Use the design tokens without React

Download [CSS variables](https://dpappo.github.io/ttc-design-system/tokens.css) or [JSON](https://dpappo.github.io/ttc-design-system/tokens.json). Both are generated from [library/tokens.ts](library/tokens.ts). The package also exports `tokens`, `lines`, `stations`, and the individual token groups.

```css
@import 'ttc-ui/tokens.css';

.station-panel {
  padding: var(--ttc-space-lg);
  color: var(--ttc-ink);
  background: var(--ttc-surface);
  border-top: 4px solid var(--ttc-green);
}
```

Use the [colour guide](https://dpappo.github.io/ttc-design-system/#colour) to check contrast before pairing two colours. The [type specimen](https://dpappo.github.io/ttc-design-system/#typography) and [spacing diagrams](https://dpappo.github.io/ttc-design-system/#layout) show how station lettering, reading text and signage modules differ.

## What the research changed

- **Letters cross the grout.** The TTC’s [2014 manual, A-18 and A-19](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=98) describes lettering applied after tile installation. The wall component lays out one continuous name and a separate trim band.
- **A line number depends on the date.** The [2014 palette](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=22) contains proposed services. The library follows the [November 2026 map](https://cdn.ttc.ca/-/media/Project/TTC/DevProto/Images/Home/Routes-and-Schedules/Landing-page-pdfs/TTC_SubwayStreetcarLightrailMap.pdf?hash=6A9776618ABDCC2FB4284D9B38C1FF20&rev=425ec74578ea4aae9703ce738b35e6d1#page=1) for lines 1, 2, 4, 5 and 6.
- **The walls have exceptions.** [John Chew and Justin Bur’s tile study](https://www.poslfit.com/jbb/Pages/subway-tiles.html) informed 27 original Line 2 pairings. The presets omit Islington and Warden’s special terminal finishes. Swatches approximate historical colours and can differ from present-day renovations.
- **Type serves different reading distances.** Compare [Joe Clark’s subway lettering research](https://joeclark.org/appearances/atypi/2007/TTC/inscribed/) with the [Crosstown wayfinding notes](https://assets.metrolinx.com/image/upload/Documents/Metrolinx/ECLRT-Wayfinding-Facts.pdf). The kit uses Nick Matavka’s Station for display lettering and a system sans-serif stack for directions. The digital controls and accessible colour adjustments are original interpretations.

[![Route 29 Dufferin to Wilson Station in amber dots](docs/destination-display.png)](https://dpappo.github.io/ttc-design-system/#destination-display)

## Develop locally

Use Node.js 24 and npm. No API keys or external services are needed to run the guide.

```sh
git clone https://github.com/dpappo/ttc-design-system.git
cd ttc-design-system
npm ci
npm run dev
```

Open the URL printed by Vite. The development command builds the downloadable library before starting the site. Run `npm run kit` again after editing library source to refresh the downloads.

| Command           | Result                                                        |
| ----------------- | ------------------------------------------------------------- |
| `npm run lint`    | Check formatting with Prettier                                |
| `npm run kit`     | Compile the package, declarations and tokens                  |
| `npm run build`   | Type-check the site and create the web and offline builds     |
| `npm run preview` | Serve the production build locally                            |
| `npm test`        | Test the production build, component examples and offline kit |

Build before testing. The browser suite uses installed Chrome by default. To use Playwright Chromium like CI, run `npx playwright install chromium` and then `TTC_BROWSER=chromium npm test`.

The tests render all station palettes, check pages at 320, 768, 1024 and 1440 px, run automated accessibility checks, exercise keyboard and download flows, and compile the examples against the packed library. These checks complement manual review with assistive technologies.

### Where to make changes

- [library/](library/) contains reusable React components, the font, CSS and tokens.
- [src/catalog.tsx](src/catalog.tsx) defines documentation pages, example controls, props and references. [src/examples.tsx](src/examples.tsx) connects each preview to the code view.
- [src/Research.tsx](src/Research.tsx) holds the bibliography, photo attributions and observation notes.
- [scripts/](scripts/) builds the package and standalone guide. [tests/](tests/) checks the built artifacts.

### Publishing

[Check and publish](.github/workflows/pages.yml) runs on pull requests and pushes to `main`. After a successful check on `main`, GitHub Pages deploys `dist/` using GitHub’s built-in workflow permissions. Relative assets and hash routes keep every component link usable under `/ttc-design-system/`. To roll back a change, revert its commit on `main` and let the same checks run.

## Credits

The interactive preview and code format takes inspiration from [Materia UI](https://www.materia-ui.com/). [Station](https://www.1001fonts.com/station-font.html) is bundled under the [SIL Open Font License](library/OFL.txt). [Phosphor](https://github.com/phosphor-icons/react) provides the interface icons and approximations of transit pictograms.

See [photograph and artwork credits](docs/credits.md) for each original file, creator and licence. The TTC insignia identifies the subject of this study. The installable package excludes the insignia and photographs.
