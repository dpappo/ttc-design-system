import { graphicIndex } from './graphicIndex'
import { asset, magazineUrl } from './assets'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  CaretRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CaretDownIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
  ListIcon,
  DownloadSimpleIcon,
  XIcon,
  CommandIcon,
  BookOpenIcon,
  NewspaperIcon,
  ShapesIcon,
} from '@phosphor-icons/react'
import { Dialog } from '../library'
import { pages, ordered, groups, getPage, type Page } from './catalog'
import { Playground } from './Playground'
import { Copy, Download } from './util'
import { Guide } from './Guide'
import '../library/styles.css'
import './docs.css'

function Navigation({ current, close }: { current: Page; close: () => void }) {
  const active = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const a = active.current
    if (
      a &&
      (a.getBoundingClientRect().bottom > window.innerHeight || a.getBoundingClientRect().top < 76)
    )
      a.scrollIntoView({ block: 'nearest' })
  }, [current])
  return (
    <nav className="side" aria-label="Documentation">
      {groups.map((name, i) => (
        <details key={name} open>
          <summary>
            {name}
            <CaretDownIcon aria-hidden weight="bold" size={14} />
          </summary>
          {pages
            .filter((page) => page.group === i)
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
            ))}
          {i === 0 && (
            <a href={magazineUrl}>
              <NewspaperIcon aria-hidden size={18} />
              Transfer magazine
            </a>
          )}
        </details>
      ))}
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
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => field.current?.focus())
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
      onKeyDown={(e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          if (hits.length)
            select((i) => (i + hits.length + (e.key === 'ArrowDown' ? 1 : -1)) % hits.length)
        }
      }}
    >
      <label>
        <MagnifyingGlassIcon size={24} aria-hidden />
        <input
          ref={field}
          type="search"
          aria-label="Search documentation"
          placeholder="Search documentation…"
          value={query}
          onChange={(e) => {
            set(e.target.value)
            select(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') selected.current?.click()
          }}
        />
      </label>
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
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }
    const shortcut = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        if (!document.querySelector('.expanded[open],.viewer[open]'))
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
  const GroupIcon = groups[current.group] === 'Get started' ? BookOpenIcon : current.icon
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
        </a>
        <button
          className="search-trigger"
          aria-keyshortcuts="Meta+K Control+K"
          onClick={() => open('search')}
        >
          <MagnifyingGlassIcon size={19} aria-hidden />
          <span>Search docs…</span>
          <kbd>
            <CommandIcon size={13} aria-hidden /> K
          </kbd>
        </button>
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
        <span className="separator" />
        <button className="kit-button" aria-label="Download kit" onClick={() => open('kit')}>
          <DownloadSimpleIcon weight="bold" size={18} aria-hidden />
          <span>Download kit</span>
        </button>
      </header>
      <aside>
        <Navigation current={current} close={close} />
      </aside>
      <main id="content" tabIndex={-1} ref={main}>
        <article key={current.slug}>
          <div className="crumbs">
            <span>
              <GroupIcon size={16} aria-hidden />
              {groups[current.group]}
            </span>
            <CaretRightIcon size={12} aria-hidden />
            <span>{current.title}</span>
            <Copy value={location.href.split('#')[0] + '#' + current.slug} label="Copy link" link />
          </div>
          <h1>{current.title}</h1>
          <p className="intro">{current.intro}</p>
          {current.api ? <Playground page={current} /> : <Guide page={current} />}
          <footer>
            {previous && (
              <a href={'#' + previous.slug}>
                <ArrowLeftIcon />
                {previous.title}
              </a>
            )}
            {next && (
              <a href={'#' + next.slug}>
                {next.title}
                <ArrowRightIcon />
              </a>
            )}
          </footer>
        </article>
      </main>
      <Dialog
        open={!!panel}
        title={
          panel === 'kit' ? 'Download kit' : panel === 'menu' ? 'Navigation' : 'Search documentation'
        }
        onClose={close}
        className={'panel ' + panel}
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
              Installation guide <ArrowRightIcon />
            </a>
          </div>
        )}
      </Dialog>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
