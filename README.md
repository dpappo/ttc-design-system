# TTC Design System

An independent React library and illustrated guide to Toronto transit design. Explore **600 graphic elements**, **289 sign faces**, **15 assembled signs**, **24 editable components** and **27 historical station palettes**. Compare them with annotated photographs from the network.

[**Explore the live library**](https://dpappo.github.io/ttc-design-system/) · [Read Transfer](https://dpappo.github.io/ttc-design-system/transfer/) · [Browse the manual drawings](https://dpappo.github.io/ttc-design-system/#graphics) · [Download the offline kit](https://dpappo.github.io/ttc-design-system/ttc-design-system.zip) · [View the photo archive](https://dpappo.github.io/ttc-design-system/#photographs) · [Browse the research](https://dpappo.github.io/ttc-design-system/#sources)

[![The Station Tiles playground with a mint St. George wall and four additional station palettes](docs/station-tiles.png)](https://dpappo.github.io/ttc-design-system/#station-tiles)

Start with [Station Tiles](https://dpappo.github.io/ttc-design-system/#station-tiles). Switch from St. George to Christie, type your own name, then turn off the glaze to see the underlying grid. Open **Code** to copy the React example with your settings. Press **⌘ K** or **Ctrl K** to jump to another component.

This is an unofficial study of the Toronto Transit Commission’s visual language. It has no affiliation with the TTC. Service messages, arrival times, signs and directions are illustrative. Use the [TTC’s own tools](https://www.ttc.ca/) for travel information.

## Transfer magazine

[**Read Issue 01 · Toronto in Detail**](https://dpappo.github.io/ttc-design-system/transfer/)

[![Transfer magazine cover featuring Steve Morgan’s photograph of Toronto streetcar 4381](docs/transfer.png)](https://dpappo.github.io/ttc-design-system/transfer/)

Nine illustrated stories bring the components together in a transit magazine. Start with [Red Rocket](https://dpappo.github.io/ttc-design-system/transfer/#story/king), look for [a missing period at St. George](https://dpappo.github.io/ttc-design-system/transfer/#story/stgeorge) or follow [the hand-painted signs at Bathurst](https://dpappo.github.io/ttc-design-system/transfer/#story/bathurst). Each story links to its sources. The [station guide](https://dpappo.github.io/ttc-design-system/transfer/#stations) pairs five Line 2 tile reconstructions with photographs.

Press **/** to search the full issue. Bookmarks stay in your browser. Open a photograph to see the full frame, then use the arrow keys to browse the 18 images. [Steve Morgan’s cover photograph](https://commons.wikimedia.org/wiki/File:Toronto_PCC_streetcar_with_water-filled_bumper_on_route_504_%281987%29.jpg) is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See the [complete image credits](docs/credits.md).

## Use it in a React project

Install the compiled package directly from GitHub Pages. It supports React 18.2 and 19, includes TypeScript declarations and needs only React at runtime.

```sh
npm install https://dpappo.github.io/ttc-design-system/ttc-ui-1.2.0.tgz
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

**Working offline?** Extract the [full kit](https://dpappo.github.io/ttc-design-system/ttc-design-system.zip) and open `TTC Design System.html` in a browser. It embeds the examples, photographs, typeface and downloads. Open `Transfer.html` to read the full issue offline. External references require a connection. To install from the kit, keep the package archive intact and run `npm install ./ttc-ui-1.2.0.tgz` from the folder containing it.

## Find a drawing

[Search the graphic library](https://dpappo.github.io/ttc-design-system/#graphics/G-04-A001) by name or TTC code. Pick a drawing to change its size, compare the PDF colours, remove a dark panel or download an SVG. Each result links to its original page. For design tools, [download the complete SVG archive](https://dpappo.github.io/ttc-design-system/ttc-graphics.zip). The ZIP includes **974 SVGs**. The 600 graphic elements, 289 sign faces and 15 complete examples account for 904 drawings. A separate folder contains the 70 room symbols isolated from their captioned signs. The two shaded pole illustrations are PNG references.

[![Wheelchair, elevator, subway, bus and streetcar drawings from the manual above the five rendered components](docs/pictograms.png)](https://dpappo.github.io/ttc-design-system/#graphics/G-04-A)

The upper row shows the [manual’s accessibility and general symbols](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=42). The lower row uses the same path geometry with [specified RGB values](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=22). Look for the solid head, distinct wheel arc, footrest and white rim on G-04-A001. G-04-A101 adds a dark outline for a light surface.

| Family                                                            | Entries | What to look for                                                                                                                |
| ----------------------------------------------------------------- | ------: | ------------------------------------------------------------------------------------------------------------------------------- |
| [G-01](https://dpappo.github.io/ttc-design-system/#graphics/G-01) |      33 | 25 directional drawings and eight outlined variants                                                                             |
| [G-02](https://dpappo.github.io/ttc-design-system/#graphics/G-02) |      14 | Seven historical line codes on dark and light backgrounds                                                                       |
| [G-03](https://dpappo.github.io/ttc-design-system/#graphics/G-03) |      77 | TTC signatures, organizations, transit partners and landmarks                                                                   |
| [G-04](https://dpappo.github.io/ttc-design-system/#graphics/G-04) |     397 | 17 access, 99 general, 60 operations, 142 regulatory, 68 prohibition, one passenger assistance and 10 priority seating drawings |
| [G-06](https://dpappo.github.io/ttc-design-system/#graphics/G-06) |      10 | Elevator level buttons                                                                                                          |
| [G-07](https://dpappo.github.io/ttc-design-system/#graphics/G-07) |      15 | Text layouts and alignment                                                                                                      |
| [G-08](https://dpappo.github.io/ttc-design-system/#graphics/G-08) |      26 | Stop poles, bus bays and route modules                                                                                          |
| [G-09](https://dpappo.github.io/ttc-design-system/#graphics/G-09) |      28 | Emergency exit figures, arrows and combined modules                                                                             |

The [September 2014 manual](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf) skips G-05. Its [printed page 52](https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page=49) uses G-04-D128 twice. Both drawings are preserved as `G-04-D128-car` and `G-04-D128-platform`. The [manual index](https://dpappo.github.io/ttc-design-system/#manual) links to all 244 PDF sheets, compares module sizes and identifies which signs have separate detail sheets.

### Find a finished sign

[![Accessible washroom, priority seating, fares button and St George map from the sign library](docs/sign-faces.png)](https://dpappo.github.io/ttc-design-system/#graphics/A-20-049)

| Section 4 artwork                                                         | Faces | Examples                                                                            |
| ------------------------------------------------------------------------- | ----: | ----------------------------------------------------------------------------------- |
| [Identification](https://dpappo.github.io/ttc-design-system/#graphics/A-) |    92 | Waiting areas, 70 room signs, stairwells and staff washrooms                        |
| [Regulatory](https://dpappo.github.io/ttc-design-system/#graphics/B-)     |   169 | 148 danger and notice signs, vehicle decals and markers                             |
| [Operational](https://dpappo.github.io/ttc-design-system/#graphics/C-)    |    28 | Elevator controls, intercoms, tactile directories, floor tags and four station maps |

Open [A-20-049](https://dpappo.github.io/ttc-design-system/#graphics/A-20-049) and select **Symbol only** to export the accessible washroom pictogram separately. Use **Enlarge drawing** and **4×** to read the [St George westbound map](https://dpappo.github.io/ttc-design-system/#graphics/C-18-1B-P-W). The [manual index](https://dpappo.github.io/ttc-design-system/#manual) cross-references 75 sign types, 122 historical map entries, two stop pole illustrations and nine module sizes. The 2014 manual illustrates four of those map entries. The other rows lead to the relevant schedule.

### Use an original layout or compose a sign

```tsx
import 'ttc-ui/styles.css'
import { Arrow, Pictogram } from 'ttc-ui'
import { ManualGraphic, SignExample } from 'ttc-ui/manual'

export function WayfindingStudy() {
  return (
    <>
      <Pictogram symbol="accessible" surface="light" size={48} />
      <Arrow direction="up-then-up-right" size={64} />
      <ManualGraphic code="G-04-A001" size={96} inkMode="proof" />
      <ManualGraphic code="A-20-049" symbolOnly size={96} />
      <SignExample name="jane" size={560} />
    </>
  )
}
```

- `Pictogram` sizes the visible tile. Choose `surface="dark"` or `"light"` for the surrounding sign. The 14 paired symbols cover common passenger-facing uses.
- `Arrow` supports every G-01 drawing. Unboxed arrows inherit the current text colour. The arrow size includes the clear space inside the module.
- `ManualGraphic` renders any indexed plate. Its size is the full cell width. The default uses RGB signage colours. Set `inkMode="proof"` for the preview inks, `background={false}` to omit a dark panel or `label=""` beside an equivalent visible label.
- `SignExample` preserves fixed text outlines from the route, typography and exit plates. Try `jane`, `queen`, `westbound` or `yongeExit`. Use `DirectionSign`, `PlatformHeader` and `ExitSign` for editable text.
- The `ttc-ui/manual` entry exports `plates`, `signExamples`, `signTypes`, `faceSizes`, `modules` and `mapSchedule`. The main component entry loads only its own subset. The full set is also available as [individual SVGs in one ZIP](https://dpappo.github.io/ttc-design-system/ttc-graphics.zip).

[![An upper-left arrow, U-turn, compound turn and two line badges in the manual and the React components](docs/arrows.png)](https://dpappo.github.io/ttc-design-system/#arrows)

## Find a component

| Use case                  | Components                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Station identity          | [StationTile](https://dpappo.github.io/ttc-design-system/#station-tiles), [PlatformHeader](https://dpappo.github.io/ttc-design-system/#platform-headers)                                                                                                                                                                                                                                                                                                                    |
| Wayfinding                | [DirectionSign](https://dpappo.github.io/ttc-design-system/#direction-signs), [ExitSign](https://dpappo.github.io/ttc-design-system/#exit-signs), [Pictogram](https://dpappo.github.io/ttc-design-system/#pictograms), [Arrow](https://dpappo.github.io/ttc-design-system/#arrows)                                                                                                                                                                                          |
| Lines and stops           | [LineBadge](https://dpappo.github.io/ttc-design-system/#line-badges), [RouteBadge](https://dpappo.github.io/ttc-design-system/#route-badges), [StopMarker](https://dpappo.github.io/ttc-design-system/#stop-markers), [LineDiagram](https://dpappo.github.io/ttc-design-system/#line-diagrams)                                                                                                                                                                              |
| Passenger information     | [DestinationDisplay](https://dpappo.github.io/ttc-design-system/#destination-display), [NextTrain](https://dpappo.github.io/ttc-design-system/#next-train), [ArrivalBoard](https://dpappo.github.io/ttc-design-system/#arrivals), [ServiceAlert](https://dpappo.github.io/ttc-design-system/#alerts)                                                                                                                                                                        |
| Actions and forms         | [Button](https://dpappo.github.io/ttc-design-system/#buttons), [TextField](https://dpappo.github.io/ttc-design-system/#text-fields), [TextArea](https://dpappo.github.io/ttc-design-system/#text-area), [RadioGroup](https://dpappo.github.io/ttc-design-system/#radio-group), [Select](https://dpappo.github.io/ttc-design-system/#select), [Checkbox](https://dpappo.github.io/ttc-design-system/#checkbox), [Switch](https://dpappo.github.io/ttc-design-system/#switch) |
| Navigation and disclosure | [Tabs](https://dpappo.github.io/ttc-design-system/#tabs), [Accordion](https://dpappo.github.io/ttc-design-system/#accordion), [Dialog](https://dpappo.github.io/ttc-design-system/#dialog)                                                                                                                                                                                                                                                                                  |

[![Exit to Yonge Street with separate wayfinding and emergency symbols](docs/exit-signs.png)](https://dpappo.github.io/ttc-design-system/#exit-signs)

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
- **Type serves different reading distances.** Compare [Joe Clark’s subway lettering research](https://joeclark.org/appearances/atypi/2007/TTC/inscribed/) with the [Crosstown wayfinding notes](https://assets.metrolinx.com/image/upload/Documents/Metrolinx/ECLRT-Wayfinding-Facts.pdf). Editable station names prefer locally installed Bloor-Yonge and fall back to Nick Matavka’s Station. Directional text prefers Swiss 721, then Helvetica Neue, Helvetica or Arial. The fixed SVG examples retain their drawn lettering.

[![Route 29 Dufferin to Wilson Station in amber dots](docs/destination-display.png)](https://dpappo.github.io/ttc-design-system/#destination-display)

### Fidelity and scope

The [graphic register and source notes](docs/fidelity.md) distinguish plate artwork, editable layouts, installed examples and web controls. The [service alert tabs](https://www.ttc.ca/service-alerts), [route listings](https://www.ttc.ca/routes-and-schedules) and [public website](https://www.ttc.ca/customer-service/contact-us) provide the screen references. The guide uses the same React components it documents. See [navigation and search](src/main.tsx), [playground tabs and settings](src/Playground.tsx) and [drawing filters](src/Manual.tsx). The archive preserves historic marks and service plans. Check current conditions independently before presenting travel information.

## Develop locally

Use Node.js 24 and npm. No API keys or external services are needed to run the guide.

```sh
git clone https://github.com/dpappo/ttc-design-system.git
cd ttc-design-system
npm ci
npm run dev
```

Open the URL printed by Vite. Append `/transfer/` for the magazine. The development command builds the downloadable library before starting the site. Run `npm run kit` again after editing library source to refresh the downloads.

| Command           | Result                                                        |
| ----------------- | ------------------------------------------------------------- |
| `npm run lint`    | Check formatting with Prettier                                |
| `npm run kit`     | Compile the package, declarations and tokens                  |
| `npm run build`   | Type-check the site and create the web and offline builds     |
| `npm run preview` | Serve the production build locally                            |
| `npm test`        | Test the production build, component examples and offline kit |

Build before testing. The browser suite uses installed Chrome by default. To use Playwright Chromium like CI, run `npx playwright install chromium` and then `TTC_BROWSER=chromium npm test`.

The tests compare every numbered SVG to the component output, check all 75 sign records, render all station palettes, check pages at 320, 768, 1024 and 1440 px, run automated accessibility checks, exercise keyboard and download flows, and compile the examples against the packed library. These checks complement manual review with assistive technologies.

### Verify against the source

Normal builds use checked-in vectors. To reproduce the artwork, save the linked 2014 PDF as `standards.pdf` outside the repository and use Python 3.12 in a virtual environment. The importer checks the source SHA-256 before writing. Substitute the path to your copy below.

```sh
python -m pip install pypdfium2==5.13.0 Pillow numpy
python -B scripts/digitize.py /path/to/standards.pdf
npm run build
python -B scripts/verify-graphics.py /path/to/standards.pdf
```

The last command renders all 974 released SVGs in Chrome and compares them with PDFium rasters of the source cells. It reports outliers for review. A small difference is expected from antialiasing, grid rounding and RGB conversion. See [how the comparison works](docs/fidelity.md).

### Where to make changes

- [library/](library/) contains reusable React components, the font, CSS and tokens.
- [src/catalog.tsx](src/catalog.tsx) defines documentation pages, example controls, props and references. [src/examples.tsx](src/examples.tsx) connects each preview to the code view.
- [src/Research.tsx](src/Research.tsx) holds the bibliography. [src/photoData.ts](src/photoData.ts) contains shared photo credits and observation notes.
- [src/transfer/](src/transfer/) contains the magazine. Edit [issue.ts](src/transfer/issue.ts) for stories, sources, station notes and additional photographs. Each story ID doubles as a permanent link and bookmark key.
- [scripts/](scripts/) builds the package and standalone guide. [tests/](tests/) checks the built artifacts.

### Publishing

[Check and publish](.github/workflows/pages.yml) runs on pull requests and pushes to `main`. After a successful check on `main`, GitHub Pages deploys `dist/` using GitHub’s built-in workflow permissions. Relative assets and hash routes keep every component link usable under `/ttc-design-system/`. To roll back a change, revert its commit on `main` and let the same checks run.

## Credits

The interactive preview and code format takes inspiration from [Materia UI](https://www.materia-ui.com/). [Station](https://www.1001fonts.com/station-font.html) is bundled under the [SIL Open Font License](library/OFL.txt). [Phosphor](https://github.com/phosphor-icons/react) provides the documentation interface icons. The kit’s transit artwork comes from the September 2014 TTC manual.

See [photograph and artwork credits](docs/credits.md) for each original file, creator and licence. The TTC insignia identifies the subject of this study. The package includes historical logo plates and excludes the photographs. The TTC and third-party marks remain associated with their respective owners. No endorsement is implied.
