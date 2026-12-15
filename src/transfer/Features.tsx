import { useState } from 'react'
import { ArrowsOutIcon, BookmarkSimpleIcon } from '@phosphor-icons/react'
import {
  Arrow,
  DestinationDisplay,
  DirectionSign,
  LineBadge,
  Pictogram,
  StopMarker,
  StationTile,
} from '../../library'
import { archive, covers, issue, stops, photo, stories, type Photo, type Story } from './issue'

export function ArrowMark({
  way,
  size = 29,
}: {
  way: 'right' | 'left' | 'up' | 'down-right' | 'up-right'
  size?: number
}) {
  return (
    <span className="direction" aria-hidden="true">
      <Arrow direction={way} size={size} />
    </span>
  )
}

export function StoryLabel({ item }: { item: Story }) {
  return (
    <span className="story-route">
      <Pictogram surface="light" symbol={item.mode} size={28} />
      {item.route && (
        <span className="story-number">
          <span className="visually-hidden">Route </span>
          {item.route}
        </span>
      )}
      {item.line && <LineBadge line={item.line} size={28} />}
      <span>{item.place}</span>
    </span>
  )
}

export type Actions = {
  photo: (id: string) => void
  toggle: (id: string) => void
  saved: string[]
}

export function Credit({ image }: { image: Photo }) {
  return (
    <span className="credit">
      <a href={image.file}>{image.credit}</a> · <a href={image.terms}>{image.licence}</a>
    </span>
  )
}

export function Save({ item, actions }: { item: Story; actions: Actions }) {
  const saved = actions.saved.includes(item.id)
  const label = (saved ? 'Remove from saved' : 'Save story') + ' · ' + item.title
  return (
    <button
      className="bookmark"
      aria-pressed={saved}
      title={label}
      aria-label={label}
      onClick={() => actions.toggle(item.id)}
    >
      <BookmarkSimpleIcon weight={saved ? 'fill' : 'regular'} size={25} aria-hidden />
    </button>
  )
}

function BigPhoto({ id, onOpen }: { id: string; onOpen: Actions['photo'] }) {
  const image = photo(id)
  return (
    <button
      className="lead-photo"
      onClick={() => onOpen(id)}
      aria-label={'Enlarge photograph · ' + image.caption}
    >
      <img key={id} fetchPriority="high" src={image.src} alt={image.alt} />
      <span className="photo-tag">
        <ArrowsOutIcon size={17} aria-hidden />
        {image.caption}
      </span>
    </button>
  )
}

export function Cover({ actions }: { actions: Actions }) {
  const [index, pick] = useState(0)
  const story = covers[index]
  const change = (delta: number) => pick((i) => (i + delta + covers.length) % covers.length)
  const split = story.title.indexOf(' ')
  const link = '#story/' + story.id
  return (
    <section className="cover" aria-label="Cover stories" aria-roledescription="carousel">
      <div className="cover-left">
        <div className="cover-story" aria-live="polite" aria-atomic="true">
          <div className="cover-info">
            <StoryLabel item={story} />
            <span>Issue 01 · Cover</span>
          </div>
          <h1 key={story.id}>
            <a href={link}>
              {story.title.slice(0, split)}
              <br /> {story.title.slice(split + 1)}
              <span className="period">.</span>
            </a>
          </h1>
          <p className="deck">{story.deck}</p>
          <div className="read-tools">
            <a className="ttc-button read" data-variant="primary" href={link}>
              Read story <ArrowMark way="right" size={28} />
            </a>
            <Save actions={actions} item={story} />
          </div>
        </div>
        <div className="turn">
          <button aria-label="Previous cover story" onClick={() => change(-1)}>
            <ArrowMark way="left" size={34} />
          </button>
          <span className="sequence">
            0{index + 1} <span>/ 0{covers.length}</span>
          </span>
          <button aria-label="Next cover story" onClick={() => change(1)}>
            <ArrowMark way="right" size={34} />
          </button>
        </div>
      </div>
      <BigPhoto id={story.id} onOpen={actions.photo} />
    </section>
  )
}

const modes = ['all', 'subway', 'streetcar', 'bus'] as const
export function Issue({ actions }: { actions: Actions }) {
  const [mode, filter] = useState<(typeof modes)[number]>('all')
  const filtered = issue.filter((s) => mode === 'all' || s.mode === mode)
  return (
    <section className="issue pad" id="stories" aria-labelledby="this-issue">
      <div className="section-title">
        <h2 id="this-issue">In this issue</h2>
        <div className="filters" role="group" aria-label="Filter stories">
          {modes.map((m) => (
            <button key={m} aria-pressed={m === mode} onClick={() => filter(m)}>
              {m !== 'all' && <Pictogram surface="light" symbol={m} size={23} aria-hidden />}
              {m === 'all' ? 'All stories' : m[0].toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <span className="visually-hidden" role="status">
        {filtered.length} stories
      </span>
      <div className="stories">
        {filtered.map((item) => (
          <article className="story" key={item.id}>
            <a href={'#story/' + item.id}>
              <div className="story-image" data-story={item.id}>
                {item.id === 'stgeorge' ? (
                  <StationTile station="St. George" />
                ) : (
                  <img
                    src={photo(item.image ?? item.id).src}
                    alt={photo(item.image ?? item.id).alt}
                    loading="lazy"
                  />
                )}
              </div>
              <StoryLabel item={item} />
              <h3>
                {item.title}
                <ArrowMark way="up-right" />
              </h3>
            </a>
            <Save actions={actions} item={item} />
          </article>
        ))}
      </div>
    </section>
  )
}

export function Stations({ onOpen }: { onOpen: Actions['photo'] }) {
  const [at, select] = useState(1)
  const station = stops[at]
  const next = (d: number) => select((i) => (i + d + stops.length) % stops.length)
  return (
    <section id="stations" className="stations pad" aria-labelledby="station-title">
      <div className="section-title">
        <h2 id="station-title">Station guide</h2>
        <div className="line-title">
          <LineBadge line={2} size={34} ring /> Bloor–Danforth
        </div>
      </div>
      <div className="wall-wrap">
        <div aria-live="polite">
          <StationTile station={station.name} key={station.name} />
        </div>
        <div className="wall-tools">
          <button aria-label="Previous station" onClick={() => next(-1)}>
            <ArrowMark way="left" size={44} />
          </button>
          <button aria-label="Next station" onClick={() => next(1)}>
            <ArrowMark way="right" size={44} />
          </button>
        </div>
      </div>
      <div className="stops" role="group" aria-label="Choose a station">
        {stops.map(({ name }, i) => (
          <button key={name} onClick={() => select(i)} aria-pressed={at === i}>
            <i aria-hidden />
            {name}
          </button>
        ))}
      </div>
      <div className="station-info">
        <div key={station.name}>
          <h3>{station.name}</h3>
          <p>
            {station.note} <a href={station.source}>{station.link}</a>
          </p>
          <button className="text-link" onClick={() => onOpen(station.id)}>
            View station photograph <ArrowMark way="up-right" size={23} />
          </button>
        </div>
        <div className="wayfinding">
          <DirectionSign line={2} title="Westbound" detail="Towards Kipling" arrow="left" />
          <DirectionSign line={2} title="Eastbound" detail="Towards Kennedy" arrow="right" />
        </div>
      </div>
    </section>
  )
}

export function Gallery({ onOpen }: { onOpen: Actions['photo'] }) {
  const [expanded, show] = useState(false)
  const ids = ['humber', 'leslie', 'georgewall', 'yonge']
  const all = [...ids.map(photo), ...archive.filter((p) => !ids.includes(p.id))]
  return (
    <section id="archive" className="gallery pad" aria-labelledby="archive-title">
      <div className="section-title">
        <h2 id="archive-title">Photo archive</h2>
        <button
          className="text-link"
          aria-controls="photo-grid"
          aria-expanded={expanded}
          onClick={() => show(!expanded)}
        >
          {expanded ? 'Show fewer' : 'View all ' + all.length}
          <ArrowMark way={expanded ? 'up' : 'down-right'} />
        </button>
      </div>
      <div id="photo-grid">
        {all.slice(0, expanded ? all.length : 4).map((p) => (
          <button onClick={() => onOpen(p.id)} key={p.id} aria-label={'View ' + p.caption}>
            <img loading="lazy" src={p.src} alt={p.alt} />
            <span>{p.caption}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Photograph({
  image,
  onOpen,
  caption,
}: {
  image: Photo
  onOpen: Actions['photo']
  caption?: string
}) {
  return (
    <figure>
      <BigPhoto id={image.id} onOpen={onOpen} />
      <figcaption>
        <span className="caption">
          {image.caption}
          {caption && ' · ' + caption}
        </span>
        <Credit image={image} />
      </figcaption>
    </figure>
  )
}
function Illustration({ inset, onOpen }: { inset: Story['inset']; onOpen: Actions['photo'] }) {
  if ('photo' in inset)
    return <Photograph image={photo(inset.photo)} onOpen={onOpen} caption={inset.caption} />
  return (
    <figure className="illustration">
      {inset.graphic === 'pole' && (
        <StopMarker
          accessible
          stop="1234"
          routes={[
            { route: '124' },
            { route: '162', service: 'limited' },
            { route: '352', service: 'night' },
          ]}
        />
      )}
      {inset.graphic === 'rollsign' && (
        <DestinationDisplay name="Broadview" destination="Station" route="504" format="rollsign" />
      )}
      {inset.graphic === 'branches' && (
        <>
          <DestinationDisplay name="King" destination="Distillery" route="504A" />
          <DestinationDisplay name="King" destination="Broadview Station" route="504B" />
        </>
      )}
      <figcaption>{inset.caption}</figcaption>
    </figure>
  )
}

export function Reader({ item, actions }: { item: Story; actions: Actions }) {
  const next = stories[(stories.indexOf(item) + 1) % stories.length]
  return (
    <article className="reader pad" data-story={item.id}>
      <div className="reader-top">
        <a href="#stories" className="text-link">
          <ArrowMark way="left" />
          All stories
        </a>
        <small>Issue 01 · December 2026</small>
        <Save item={item} actions={actions} />
      </div>
      <div className="article-heading">
        <StoryLabel item={item} />
        <h1>
          {item.title}
          <span className="period">.</span>
        </h1>
        <p className="deck">{item.deck}</p>
      </div>
      <Photograph image={photo(item.image ?? item.id)} onOpen={actions.photo} />
      <div className="prose opening">
        {item.opening.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <Illustration inset={item.inset} onOpen={actions.photo} />
      <div className="prose">
        <h2>{item.subhead}</h2>
        {item.closing.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <section className="sources" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Sources &amp; further reading</h2>
        <ul>
          {item.sources.map(([label, url]) => (
            <li key={url}>
              <a href={url}>{label}</a>
            </li>
          ))}
        </ul>
      </section>
      <a className="next-story" href={'#story/' + next.id}>
        <span>Next story</span>
        <strong>{next.title}</strong>
        <ArrowMark way="right" size={54} />
      </a>
    </article>
  )
}
