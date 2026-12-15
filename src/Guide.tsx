import { magazineUrl, repositoryUrl } from './assets'
import { Graphics, Manual } from './Manual'
import { ArrowMark } from './ArrowMark'
import { StationTile } from '../library'
import { pages, type Page } from './catalog'
import { Accessibility, Colours, Iconography, Identity, Layout, Typography } from './Foundations'
import { Photos, References } from './Research'
import { Code, Download, External, archive } from './util'
import './guide.css'

function Overview() {
  return (
    <>
      <section>
        <div className="overview-wall">
          <StationTile station="Spadina" />
        </div>
        <h2>Reading the system</h2>
        <p>
          Look across the tracks to confirm the station. Look up at a black panel to choose a direction.
          Look for the numbered circle when changing lines. Each of these decisions calls for a different
          balance of lettering, colour and symbols.
        </p>
        <h3>What comes from the TTC</h3>
        <p>
          The 2014 manual documents how signs are assembled. Photographs show the materials, local
          variations and earlier designs that coexist with those rules. The November 2026 network map
          supplies the current line numbering used here.
        </p>
        <h3>What this library adds</h3>
        <p>
          The digital controls draw on TTC.ca. Tile shades and locally available typefaces vary. Use the
          kit for prototypes, editorial projects and digital interfaces. Station details, directions and
          departure times in demos are illustrative. This project is unaffiliated with the TTC.
        </p>
        <h3>How this guide uses the kit</h3>
        <p>
          The navigation uses <a href="#accordion">Accordion</a> to group pages. On each component page,{' '}
          <a href="#tabs">Tabs</a> switches between the preview and its code. See how the{' '}
          <External href={repositoryUrl + '/blob/main/src/Playground.tsx'}>playground</External> connects
          those tabs to the fields below them.
        </p>
        <div className="buttons-row">
          <a className="download" href="#installation">
            Install the library <ArrowMark way="right" size={24} />
          </a>
          <a className="download" href="#graphics">
            Browse 889 drawings <ArrowMark way="right" size={24} />
          </a>
          <a className="download" href="#sources">
            Read the sources <ArrowMark way="right" size={24} />
          </a>
          <a className="download" href={magazineUrl}>
            Read Transfer <ArrowMark way="right" size={24} />
          </a>
        </div>
      </section>
      <section>
        <h2>Library index</h2>
        <div className="library-index">
          {pages
            .filter((p) => p.api)
            .map(({ slug, title, icon: Icon }) => (
              <a key={slug} href={'#' + slug}>
                <Icon />
                {title}
              </a>
            ))}
        </div>
      </section>
      <section>
        <h2>Across the network</h2>
        <Photos subset={[3, 5, 6]} />
      </section>
    </>
  )
}
function Installation() {
  return (
    <>
      <section>
        <h2>Install the local package</h2>
        <p>
          Download the archive into your project folder. Use React 18.2 or 19, with a bundler that
          supports ES modules, CSS imports and font URLs. Leave the archive compressed.
        </p>
        <div className="buttons-row">
          <Download>{archive}</Download>
        </div>
        <Code heading="Terminal" text={'npm install ./' + archive} />
        <p>
          The archive includes {pages.filter((p) => p.api).length} editable components, two manual
          viewers, TypeScript declarations, design tokens and the Station typeface. React is the only
          peer dependency. Keep the archive alongside your lockfile for repeatable installs.
        </p>
      </section>
      <section>
        <h2>Render a station</h2>
        <p>
          Import the stylesheet once at the entry point. The Code view on each component page updates
          with the example settings.
        </p>
        <Code
          text={`import 'ttc-ui/styles.css'
import { StationTile, DirectionSign } from 'ttc-ui'

export function Station() {
  return (
    <section aria-label="Bathurst station">
      <StationTile station="Bathurst" />
      <DirectionSign line={2} title="Eastbound" detail="Towards Kennedy" />
    </section>
  )
}`}
        />
      </section>
      <section>
        <h2>Use the tokens separately</h2>
        <p>
          Import <code>ttc-ui/tokens.css</code> for custom properties, or read <code>tokens</code> from
          the package. Scope overrides to an ancestor. Keep network identification colours stable when
          changing the surrounding theme.
        </p>
        <Code
          heading="CSS"
          text={`.station-panel {
  padding: var(--ttc-space-lg);
  background: var(--ttc-surface);
  color: var(--ttc-ink);
  border-top: 4px solid var(--ttc-green);
}`}
        />
        <div className="buttons-row">
          <Download name="tokens.css">CSS variables</Download>
          <Download name="tokens.json">JSON tokens</Download>
        </div>
      </section>
      <section>
        <h2>Use the manual artwork</h2>
        <p>
          Load the separate manual export for all 600 graphic cells, 289 sign faces and 15 assembled
          signs. Inline SVGs work without the component stylesheet. Select an entry in the{' '}
          <a href="#graphics">graphic library</a> to copy its code.
        </p>
        <Code
          text={
            'import { ManualGraphic, SignExample } from \'ttc-ui/manual\'\n\nexport function Sample() {\n  return (<>\n    <ManualGraphic code="G-04-A001" size={80} />\n    <SignExample name="jane" size={480} />\n  </>)\n}'
          }
        />
        <Download name="ttc-graphics.zip">SVG set and index</Download>
      </section>
      <section>
        <h2>Before shipping</h2>
        <p>
          Check long names, both directions, 200% zoom and keyboard access. Verify any service data
          separately. See <a href="#sources">sources and credits</a> for the font and photo licences.
        </p>
      </section>
    </>
  )
}
function Sources() {
  return (
    <>
      <section>
        <h2>How to use these sources</h2>
        <p>
          Use dated manuals to reconstruct dimensions and terminology. Compare photographs from the same
          line to separate a recurring rule from a local exception. Check the dated network map before
          assigning a line number. All physical colours on the tile samples are approximations.
        </p>
      </section>
      <section>
        <h2>Bibliography</h2>
        <References />
      </section>
      <section>
        <h2>Photograph credits</h2>
        <p>
          Each image links to its original file and terms. Images are resized and converted to WebP, with
          display crops in the gallery. Share-alike photographs keep their respective licences.
        </p>
        <Photos credits />
      </section>
    </>
  )
}
function Archive() {
  return (
    <>
      <section>
        <Photos />
      </section>
      <section className="text-section">
        <h2>Further viewing</h2>
        <p>
          Photographs are resized WebP reproductions from Wikimedia Commons. Open any view for the
          source, author and licence. The colour of a wall changes with its lighting and the camera.
          Compare the pairing of field and trim before comparing individual shades.
        </p>
        <References ids={['mapper', 'spacing', 'clark', 'cross']} />
      </section>
    </>
  )
}
const guides: Record<string, () => React.ReactNode> = {
  overview: Overview,
  graphics: Graphics,
  manual: Manual,
  installation: Installation,
  colour: Colours,
  typography: Typography,
  layout: Layout,
  iconography: Iconography,
  accessibility: Accessibility,
  identity: Identity,
  photographs: Archive,
  sources: Sources,
}
export function Guide({ page }: { page: Page }) {
  const View = guides[page.slug]
  return <View />
}
