import { commons, photos, licenceLink } from './photoData'
import { asset } from './assets'
import { useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import { Dialog } from '../library'
import { External } from './util'

export const manual =
  'https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf'
const records: Record<string, string[]> = {
  standards: [
    'TTC · Wayfinding Standards Manual',
    'September 2014, archived by Joe Clark. The basis for geometry, graphic modules and RGB references.',
    manual,
  ],
  wall: [
    'Station identification · A-18 and A-19',
    'TTC, 2014, printed pages 127–130. Separate specifications for the large tile name and the repeating border.',
    manual + '#page=98',
  ],
  type: [
    'Type and colour · 2.3–2.4',
    'TTC, 2014, printed pages 23–26. Swiss 721, Bloor-Yonge and colour specifications.',
    manual + '#page=20',
  ],
  symbols: [
    'Accessibility pictograms · §2.10.3',
    'G-04-A001 to A010 and A101 to A107, including the wheelchair, lift and ramp.',
    manual + '#page=42',
  ],
  general: [
    'General pictograms · §2.10.4',
    'G-04-B009 through B011 show the distinct subway, bus and streetcar fronts. See sheet 45 for the outlined variants.',
    manual + '#page=43',
  ],
  poleDrawing: [
    'Kydex stop pole · C-14',
    'The red reflective bands, insignia and route panel on printed page 265.',
    manual + '#page=222',
  ],
  exits: [
    'Exit layout · §2.16.4',
    'Yonge Street and Woodbine Avenue examples. The wayfinding arrow and emergency exit panels are separate.',
    manual + '#page=67',
  ],
  web: [
    'TTC.ca · Website controls',
    'Public site styles for buttons, Sitecore form fields and disclosures. The native browser supplies control behaviour.',
    'https://www.ttc.ca/customer-service/contact-us',
  ],
  alertsWeb: [
    'TTC.ca · Service alerts',
    'The service tabs, adjacent line identifier, information column and divider.',
    'https://www.ttc.ca/service-alerts',
  ],
  routesWeb: [
    'TTC.ca · Routes and schedules',
    'Station, stop and route search and passenger information.',
    'https://www.ttc.ca/routes-and-schedules',
  ],
  lineCodes: [
    'Line codes · 2.8',
    'TTC, 2014, printed pages 37–38. Circle geometry and the white rim on dark signs.',
    manual + '#page=34',
  ],
  arrows: [
    'Arrows · 2.7',
    'TTC, 2014, printed pages 33–36. Direction, alignment and grouping rules.',
    manual + '#page=30',
  ],
  modules: [
    'Text modules · 2.13',
    'TTC, 2014, printed pages 60–64. Text, symbols, arrow direction and sample compositions.',
    manual + '#page=57',
  ],
  poles: [
    'Surface stop modules · 2.14',
    'TTC, 2014, printed page 65. Service colours, branch letters and overnight symbols.',
    manual + '#page=62',
  ],
  map: [
    'Subway, light rail and streetcar map',
    'TTC, November 2026. Service numbers, line names and the stops in the diagram example.',
    'https://cdn.ttc.ca/-/media/Project/TTC/DevProto/Images/Home/Routes-and-Schedules/Landing-page-pdfs/TTC_SubwayStreetcarLightrailMap.pdf?hash=6A9776618ABDCC2FB4284D9B38C1FF20&rev=425ec74578ea4aae9703ce738b35e6d1',
  ],
  srt: [
    'Official opening dates',
    'TTC, 2024 operating statistics. Includes the closure of the Scarborough line.',
    'https://www.ttc.ca/transparency-and-accountability/Operating-Statistics/Operating-Statistics---2024/Official-Opening-Dates',
  ],
  travel: [
    'Travel training handbook',
    'TTC, 2024. Photos and guidance for recognizing surface stops.',
    'https://cdn.ttc.ca/-/media/Project/TTC/DevProto/Documents/Home/Accessibility/240521_WT_TravelTrainingHandbook_Web.pdf?rev=3a8d1d8bdfab471b9402bebcf385b226#page=24',
  ],
  tileStudy: [
    'Toronto subway station tiles',
    'John Chew and Justin Bur, revised 2018. Historical field and trim pairings, changes and exceptions.',
    'https://www.poslfit.com/jbb/Pages/subway-tiles.html',
  ],
  clark: [
    'Inscribed in the living tile',
    'Joe Clark, 2007. Photographic evidence of original lettering, overlaid signs and the St. George trial.',
    'https://joeclark.org/appearances/atypi/2007/TTC/inscribed/',
  ],
  ongpin: [
    'TTC typography history',
    'Illustrated station study archived by Joe Clark. Compare Bloor–Danforth with Spadina and Sheppard.',
    'https://joeclark.org/appearances/atypi/2007/TTC/inscribed/Ongpin-TTC.pdf',
  ],
  spacing: [
    'Has the TTC finally found their wayfinding way?',
    'Spacing Toronto, 2014. Photographs of revised signs and numbered interchanges at Bloor–Yonge.',
    'https://spacing.ca/toronto/2014/03/20/ttc-tries-subway-wayfinding/',
  ],
  cross: [
    'Eglinton Crosstown wayfinding',
    'Metrolinx. The relationship between heritage lettering, ClearviewADA, route circles and regional signage.',
    'https://assets.metrolinx.com/image/upload/Documents/Metrolinx/ECLRT-Wayfinding-Facts.pdf',
  ],
  dufferin: [
    'Dufferin route 29',
    'Can Pac Swire, photograph reproduced by The Energy Mix. An amber two-line destination display on an articulated bus.',
    'https://www.theenergymix.com/transit-advocates-hail-win-as-toronto-approves-priority-lanes/',
  ],
  rollsign: [
    'Streetcars 4239 and 4028',
    'Wikimedia Commons. Compare the route number and terminal lettering in the older window displays.',
    commons + 'TTC_ALRV_and_CLRV_streetcars_4239_and_4028.jpg',
  ],
  streetcar: [
    'Riding the streetcar',
    'TTC. Recognizing vehicles and finding the right route.',
    'https://www.ttc.ca/en/accessibility/Easier-access-on-the-TTC/Riding-the-Streetcar',
  ],
  flip: [
    'Platform flip sign',
    'Lighting Gallery. A hanging black sign with a fixed heading and changing destination.',
    'https://www.lighting-gallery.net/gallery/displayimage.php?pos=-74508',
  ],
  mapper: [
    'TTC Mapper',
    'Sean Smith. Compare the handwritten tiles at Leslie with York University and Downsview Park.',
    'https://ttcmapper.ca/leslie/',
  ],
  access: [
    'Web Content Accessibility Guidelines 2.2',
    'W3C. Colour, contrast, focus, keyboard access and minimum target size.',
    'https://www.w3.org/TR/WCAG22/',
  ],
  font: [
    'Station by Nick Matavka',
    'The unmodified Station font ships under the SIL Open Font License 1.1.',
    'https://www.1001fonts.com/station-font.html',
  ],
  logo: [
    'Toronto Transit Commission insignia',
    'Wikimedia Commons. The red and white logo identifies the subject of this study.',
    commons + 'Logo_of_the_Toronto_Transit_Commission.svg',
  ],
  icons: [
    'Phosphor Icons',
    'MIT-licensed interface icons for the guide and controls.',
    'https://phosphoricons.com/',
  ],
  inspiration: [
    'Materia UI',
    'The inspiration for pairing a browsable React library with interactive examples.',
    'https://www.materia-ui.com/',
  ],
}
export function References({ ids = Object.keys(records) }: { ids?: string[] }) {
  return (
    <div className="references">
      {ids.map((id) => {
        const [title, caption, href] = records[id]
        return (
          <a key={id} href={href} target="_blank" rel="noreferrer">
            <span>
              <strong>{title}</strong>
              <small>{caption}</small>
            </span>
            <ArrowUpRightIcon aria-hidden size={18} />
          </a>
        )
      })}
    </div>
  )
}
export function Photos({ subset, credits = false }: { subset?: number[]; credits?: boolean }) {
  const [index, setIndex] = useState(-1)
  const [src, name, credit, license, file, alt, note] = photos[index] ?? []
  if (credits)
    return (
      <div className="credits">
        {photos.map(([src, title, photographer, licence, filename]) => (
          <p key={src}>
            <External href={commons + filename}>{title}</External> · {photographer} ·{' '}
            <External href={licenceLink(licence)}>{licence}</External>
          </p>
        ))}
      </div>
    )
  return (
    <>
      <div className="photos">
        {(subset ?? photos.map((_, i) => i)).map((i) => {
          const [id, title, photographer, licence, , description] = photos[i]
          return (
            <button key={id} onClick={() => setIndex(i)}>
              <img
                loading="lazy"
                width="650"
                height="410"
                data-photo={id}
                src={asset('photos/' + id + '.webp')}
                alt={description}
              />
              <strong>
                {title}
                <ArrowUpRightIcon size={16} aria-hidden />
              </strong>
              <small>
                {photographer} · {licence}
              </small>
            </button>
          )
        })}
      </div>
      <Dialog
        open={index >= 0}
        title={name || 'Photograph'}
        onClose={() => setIndex(-1)}
        className="viewer"
      >
        {src && (
          <>
            <img src={asset('photos/' + src + '.webp')} alt={alt} />
            <p>{note}</p>
            <div className="creditline">
              <small>
                <External href={commons + file}>{credit}</External> ·{' '}
                <External href={licenceLink(license)}>{license}</External>
              </small>
              <div>
                <button
                  className="icon"
                  aria-label="Previous photo"
                  onClick={() => setIndex((index + photos.length - 1) % photos.length)}
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  className="icon"
                  aria-label="Next photo"
                  onClick={() => setIndex((index + 1) % photos.length)}
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </>
  )
}
