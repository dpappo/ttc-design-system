import { graphicIndex } from './graphicIndex'
import { asset, magazineUrl, repositoryUrl } from './assets'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
  ListIcon,
  DownloadSimpleIcon,
  NewspaperIcon,
  GithubLogoIcon,
  ShapesIcon,
} from '@phosphor-icons/react'
import { Accordion, Button, Dialog, Pictogram, TextField } from '../library'
import { ArrowMark } from './ArrowMark'
import { ordered, groups, getPage, type Page } from './catalog'
import { Playground } from './Playground'
import { Copy, Download, External } from './util'
import { Guide } from './Guide'
import '../library/styles.css'
import './docs.css'

function Navigation({ current, close }: { current: Page; close: () => void }) {
  const active = useRef<HTMLAnchorElement>(null)
  useLayoutEffect(() => {
    const link = active.current
    if (!link) return
    const group = link.closest('details')
    if (group) group.open = true
    const { top, bottom } = link.getBoundingClientRect()
    if (bottom > window.innerHeight || top < 76) link.scrollIntoView({ block: 'nearest' })
  }, [current])
  const links = (group: number) =>
    ordered
      .filter((page) => page.group === group)
      .map(({ slug, title, icon: Icon }) => (
        <a
          key={slug}
          ref={current.slug === slug ? active : null}
          aria-current={current.slug === slug ? 'page' : undefined}
          href={'#' + slug}
          onClick={close}
        >
          <Icon aria-hidden size={18} />
          {title}
        </a>
      ))
  return (
    <nav className="side" aria-label="Documentation">
      <strong>{groups[0]}</strong>
      {links(0)}
      <a href={magazineUrl}>
        <NewspaperIcon aria-hidden size={18} />
        Transfer magazine
      </a>
      <External href={repositoryUrl}>
        <GithubLogoIcon aria-hidden size={18} />
        GitHub repository
      </External>
      <Accordion items={groups.slice(1).map((label, i) => ({ label, content: links(i + 1) }))} />
      <small>
        Independent project
        <br />
        Unaffiliated with the TTC
      </small>
    </nav>
  )
}

function Search({ close }: { close: () => void }) {
  const [query, set] = useState('')
  const [active, select] = useState(0)
  const selected = useRef<HTMLAnchorElement>(null)
  const search = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => search.current?.querySelector('input')?.focus())
    return () => cancelAnimationFrame(frame)
  }, [])
  const clean = query.trim().toUpperCase()
  const hits: Pick<Page, 'title' | 'slug' | 'group' | 'icon'>[] = ordered.filter((p) =>
    [p.title, p.api, p.tags, p.intro, groups[p.group]]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  if (clean.length >= 2) {
    const symbols = Object.entries(graphicIndex)
      .filter(([code, title]) => (code + ' ' + title).toUpperCase().includes(clean))
      .slice(0, 24)
      .map(([code, title]) => ({
        title: code + ' · ' + title,
        slug: 'graphics/' + code,
        group: 1,
        icon: ShapesIcon,
      }))
    if (/^[GABC]-/.test(clean)) hits.unshift(...symbols)
    else hits.push(...symbols)
  }
  useEffect(() => {
    selected.current?.scrollIntoView({ block: 'nearest' })
  }, [active, query])
  return (
    <div
      className="search-panel"
      ref={search}
      onKeyDown={(e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          if (hits.length)
            select((i) => (i + hits.length + (e.key === 'ArrowDown' ? 1 : -1)) % hits.length)
        }
      }}
    >
      <TextField
        type="search"
        label="Search documentation"
        placeholder="Page, component or drawing code"
        value={query}
        onChange={(e) => {
          set(e.target.value)
          select(0)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') selected.current?.click()
        }}
      />
      <div className="results">
        {hits.map(({ title, slug, group, icon: Icon }, i) => (
          <a
            key={slug}
            ref={i === active ? selected : null}
            onFocus={() => select(i)}
            href={'#' + slug}
            data-active={i === active}
            onClick={close}
          >
            <Icon aria-hidden />
            {title}
            <small>{groups[group]}</small>
          </a>
        ))}
        {!hits.length && <p>No results. Try “tiles”, “button” or “colour”.</p>}
      </div>
      <small role="status">{hits.length} results · Use arrows to select and Enter to open</small>
    </div>
  )
}
function App() {
  const [current, load] = useState(() => getPage(location.hash.slice(1)))
  const [panel, open] = useState('')
  const [dark, theme] = useState(() =>
    localStorage.getItem('ttc-theme')
      ? localStorage.getItem('ttc-theme') === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const close = () => open('')
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    const change = () => {
      load(getPage(location.hash.slice(1)))
      close()
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    const shortcut = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        if (!document.querySelector('dialog[open]:not(.docs-panel)'))
          open((s) => (s === 'search' ? '' : 'search'))
      }
    }
    window.addEventListener('keydown', shortcut)
    window.addEventListener('hashchange', change)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('keydown', shortcut)
    }
  }, [])
  useEffect(() => {
    document.title = current.title + ' · TTC Design System'
  }, [current])
  const index = ordered.indexOf(current)
  const previous = ordered[index - 1],
    next = ordered[index + 1]
  const ThemeIcon = dark ? SunIcon : MoonIcon
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <header className="top">
        <button className="icon menu-toggle" aria-label="Open navigation" onClick={() => open('menu')}>
          <ListIcon />
        </button>
        <a className="brand" href="#overview">
          <img src={asset('ttc.svg')} width={80} height={32} alt="TTC" />
          Design System
          <span className="modes" aria-hidden="true">
            <Pictogram symbol="subway" size={26} />
            <Pictogram symbol="streetcar" size={26} />
            <Pictogram symbol="bus" size={26} />
          </span>
        </a>
        <Button
          variant="sign"
          className="search-trigger"
          aria-keyshortcuts="Meta+K Control+K"
          onClick={() => open('search')}
        >
          <MagnifyingGlassIcon size={19} aria-hidden />
          <span>Search docs</span>
          <kbd>⌘ K</kbd>
        </Button>
        <button
          className="icon theme-button"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => {
            theme(!dark)
            localStorage.setItem('ttc-theme', dark ? 'light' : 'dark')
          }}
        >
          <ThemeIcon />
        </button>
        <Button className="kit-button" aria-label="Download kit" onClick={() => open('kit')}>
          <DownloadSimpleIcon weight="bold" size={18} aria-hidden />
          <span>Download kit</span>
        </Button>
      </header>
      <aside>
        <Navigation current={current} close={close} />
      </aside>
      <main id="content" tabIndex={-1} ref={main}>
        <article key={current.slug}>
          <div className="crumbs">
            <span>{groups[current.group]}</span>
            <ArrowMark way="right" size={22} />
            <span>{current.title}</span>
            <Copy value={location.href.split('#')[0] + '#' + current.slug} label="Copy link" link />
          </div>
          <h1>{current.title}</h1>
          <p className="intro">{current.intro}</p>
          {current.api ? <Playground page={current} /> : <Guide page={current} />}
          <footer>
            {previous && (
              <a href={'#' + previous.slug}>
                <ArrowMark way="left" />
                {previous.title}
              </a>
            )}
            {next && (
              <a href={'#' + next.slug}>
                {next.title}
                <ArrowMark way="right" />
              </a>
            )}
          </footer>
        </article>
      </main>
      <Dialog
        open={!!panel}
        title={panel === 'kit' ? 'Download kit' : panel === 'menu' ? 'Navigation' : 'Search'}
        onClose={close}
        className={'docs-panel ' + panel}
      >
        {panel === 'menu' && <Navigation current={current} close={close} />}
        {panel === 'search' && <Search close={close} />}
        {panel === 'kit' && (
          <div className="downloads">
            <p>
              Install the library locally or take just the design tokens. The React package includes
              styles, types and the Station font.
            </p>
            {!window.TTC_FILES && import.meta.env.PROD && (
              <Download name="ttc-design-system.zip">Full kit and offline guide · .zip</Download>
            )}
            <Download>React library · .tgz</Download>
            <Download name="ttc-graphics.zip">904 SVGs + 70 room symbols · .zip</Download>
            <Download name="tokens.css">CSS variables · .css</Download>
            <Download name="tokens.json">Design tokens · .json</Download>
            <a href="#installation" onClick={close}>
              Installation guide <ArrowMark way="right" />
            </a>
          </div>
        )}
      </Dialog>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
