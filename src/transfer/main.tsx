import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookmarkSimpleIcon, ListIcon, MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Accordion, Button, Dialog, TextField, Pictogram } from '../../library'
import { ArrowMark } from '../ArrowMark'
import { repositoryUrl } from '../assets'
import {
  Cover,
  Credit,
  Gallery,
  Issue,
  Reader,
  Save,
  Stations,
  StoryLabel,
  type Actions,
} from './Features'
import { archive, guide, imagePath, photo, stories } from './issue'
import '../../library/styles.css'
import './transfer.css'

const links = [
  ['stories', 'Stories'],
  ['stations', 'Station guide'],
  ['archive', 'Photo archive'],
]
type Panel = 'Search' | 'Saved stories' | 'About Transfer' | 'Menu' | 'Photographs' | ''
const savedKey = 'transfer-issue-01'
function readSaved(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(savedKey) ?? '[]')
    return Array.isArray(ids) ? stories.map((s) => s.id).filter((id) => ids.includes(id)) : []
  } catch {
    return []
  }
}

function Wordmark() {
  return (
    <a className="wordmark" href="#cover" aria-label="Transfer home">
      <img src={imagePath('ttc.svg')} alt="TTC" />
      Transfer
    </a>
  )
}
function Navigation({ open }: { open: (value: Panel) => void }) {
  return (
    <nav aria-label="Magazine">
      {links.map(([target, label]) => (
        <a href={'#' + target} key={target} onClick={() => open('')}>
          {label}
        </a>
      ))}
      <button onClick={() => open('About Transfer')}>About</button>
    </nav>
  )
}

function PhotoViewer({ start }: { start: number }) {
  const [index, change] = useState(start)
  const move = (delta: number) => change((i) => (i + archive.length + delta) % archive.length)
  const image = archive[index]
  useEffect(() => {
    function browse(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', browse)
    return () => window.removeEventListener('keydown', browse)
  }, [])
  return (
    <div className="lightbox">
      <img key={index} src={image.src} alt={image.alt} />
      <div>
        <div aria-live="polite">
          <strong>{image.caption}</strong>
          <Credit image={image} />
        </div>
        <div className="turn">
          <button aria-label="Previous photograph" onClick={() => move(-1)}>
            <ArrowMark way="left" />
          </button>
          <span className="sequence">
            {index + 1} <span>/ {archive.length}</span>
          </span>
          <button aria-label="Next photograph" onClick={() => move(1)}>
            <ArrowMark way="right" />
          </button>
        </div>
      </div>
    </div>
  )
}

function Browse({
  savedOnly,
  actions,
  close,
}: {
  savedOnly: boolean
  actions: Actions
  close: () => void
}) {
  const [query, filter] = useState('')
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!savedOnly) {
      const id = requestAnimationFrame(() => root.current?.querySelector('input')?.focus())
      return () => cancelAnimationFrame(id)
    }
  }, [savedOnly])
  const entries = stories.filter((s) =>
    savedOnly
      ? actions.saved.includes(s.id)
      : [
          s.place,
          s.mode,
          s.title,
          s.route,
          s.line && 'Line ' + s.line,
          photo(s.image ?? s.id).caption,
          s.deck,
          s.subhead,
          ...s.opening,
          ...s.closing,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
  )
  return (
    <div ref={root} className="browse">
      {!savedOnly && (
        <TextField
          type="search"
          label="Search stories, places and routes"
          placeholder="Try King, 504 or subway"
          value={query}
          onChange={(e) => filter(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') root.current?.querySelector('a')?.click()
          }}
        />
      )}
      <p role="status">
        {entries.length
          ? entries.length + ' ' + (entries.length === 1 ? 'story' : 'stories')
          : savedOnly
            ? 'Use the bookmark beside a story to save it in this browser.'
            : 'No matches. Try a different place or route.'}
      </p>
      {savedOnly && !entries.length && (
        <Button
          onClick={() => {
            close()
            location.hash = 'stories'
          }}
        >
          Browse stories <ArrowMark way="right" />
        </Button>
      )}
      {entries.map((item) => (
        <div className="match" key={item.id}>
          <a href={'#story/' + item.id} onClick={close}>
            <img src={photo(item.image ?? item.id).src} alt="" />
            <div>
              <StoryLabel item={item} />
              <strong>{item.title}</strong>
            </div>
          </a>
          <Save item={item} actions={actions} />
        </div>
      ))}
    </div>
  )
}
function About() {
  return (
    <div className="about">
      <div className="edition">
        <Pictogram symbol="information" size={36} surface="light" />
        Issue 01 · Toronto in Detail
      </div>
      <p>
        <em>Transfer</em> is an independent magazine about Toronto transit. This issue starts with the
        things you can spot while you wait. A period goes missing at St. George. A streetcar carries
        water in its bumper. A familiar hand takes over the sign at Bathurst.
      </p>
      <p>
        Published in December 2026. These stories draw on photographs, TTC records and local archives,
        with AI assistance in research and writing. Each article links to its sources. The illustrated
        signs and tile walls are digital reconstructions.
      </p>
      <p>
        Transfer has no affiliation with the TTC. For current routes and service information, visit{' '}
        <a href="https://www.ttc.ca/">ttc.ca</a>.
      </p>
      <Accordion
        items={[
          {
            label: 'Design and code',
            content: (
              <p>
                Explore the <a href={guide + '#graphics'}>wayfinding graphics</a> and compare{' '}
                <a href={guide + '#station-tiles'}>station tiles</a>. Browse the{' '}
                <a href={repositoryUrl + '/tree/main/src/transfer'}>magazine source</a> or the full{' '}
                <a href={repositoryUrl}>GitHub repository</a>. This issue uses the Station typeface by
                Nick Matavka and symbols from the TTC’s 2014 wayfinding manual. The red route labels
                follow the proportions on the TTC’s{' '}
                <a href="https://www.ttc.ca/routes-and-schedules/504/0">504 King page</a>.
              </p>
            ),
          },
          {
            label: 'Photography credits',
            content: (
              <>
                <p>
                  Photographs from Wikimedia Commons, resized or converted to WebP where needed and
                  cropped in the layout. Share-alike images retain their original licences.
                </p>
                <ul>
                  {archive.map((p) => (
                    <li key={p.id}>
                      {p.caption} · <Credit image={p} />
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
        ]}
      />
    </div>
  )
}
function App() {
  const [hash, route] = useState(location.hash)
  const [panel, open] = useState<Panel>('')
  const [saved, save] = useState(readSaved)
  const [frame, setFrame] = useState(0)
  const [deviceOnly, warning] = useState(false)
  const main = useRef<HTMLElement>(null)
  const active = stories.find((s) => hash === '#story/' + s.id)
  const actions: Actions = {
    saved,
    toggle(id) {
      const next = saved.includes(id) ? saved.filter((i) => i !== id) : [...saved, id]
      save(next)
      try {
        localStorage.setItem(savedKey, JSON.stringify(next))
      } catch {
        warning(true)
      }
    },
    photo(id) {
      setFrame(archive.findIndex((p) => p.id === id))
      open('Photographs')
    },
  }
  useEffect(() => {
    const change = () => {
      route(location.hash)
      open('')
    }
    const shortcuts = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !document.querySelector('dialog[open]') &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault()
        open('Search')
      }
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('keydown', shortcuts)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('keydown', shortcuts)
    }
  }, [])
  useEffect(() => {
    document.title = active ? active.title + ' · Transfer' : 'Transfer · Toronto in Detail · Issue 01'
    if (active) {
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    } else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, active])
  const close = () => open('')
  return (
    <>
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <header id="cover" className="masthead pad">
        <Wordmark />
        <Navigation open={open} />
        <div className="tools">
          <button aria-label="Search" aria-keyshortcuts="/" onClick={() => open('Search')}>
            <MagnifyingGlassIcon size={25} aria-hidden />
          </button>
          <button
            className="saved"
            aria-label={'Saved stories, ' + saved.length}
            onClick={() => open('Saved stories')}
          >
            <BookmarkSimpleIcon size={23} aria-hidden />
            <span>Saved</span>
            {!!saved.length && <b>{saved.length}</b>}
          </button>
          <button className="menu-open" aria-label="Open menu" onClick={() => open('Menu')}>
            <ListIcon size={27} />
          </button>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        {active ? (
          <Reader key={active.id} item={active} actions={actions} />
        ) : (
          <>
            <Cover actions={actions} />
            <Issue actions={actions} />
            <Stations onOpen={actions.photo} />
            <Gallery onOpen={actions.photo} />
          </>
        )}
      </main>
      <footer className="pad">
        <Wordmark />
        <p>Issue 01 · Toronto in Detail · December 2026</p>
        <a href={guide + '#overview'}>
          Design system <ArrowMark way="up-right" size={22} />
        </a>
        <a href="#cover" className="to-top" aria-label="Return to cover">
          <ArrowMark way="up" size={34} />
        </a>
      </footer>
      <Dialog
        title={panel || 'Transfer'}
        open={!!panel}
        onClose={close}
        className={panel === 'Photographs' ? 'viewer' : 'transfer-panel'}
      >
        {panel === 'Photographs' && <PhotoViewer start={frame} />}
        {panel === 'About Transfer' && <About />}
        {panel === 'Menu' && <Navigation open={open} />}
        {(panel === 'Saved stories' || panel === 'Search') && (
          <Browse savedOnly={panel === 'Saved stories'} close={close} actions={actions} />
        )}
        {panel === 'Saved stories' && deviceOnly && (
          <p>Browser storage is unavailable. Bookmarks will last until you reload.</p>
        )}
      </Dialog>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
