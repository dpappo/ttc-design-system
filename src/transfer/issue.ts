import { photos, commons, licenceLink } from '../photoData'
import type { Line } from '../../library'

export const guide = window.TTC_FILES ? './TTC Design System.html' : '../'
export const imagePath = (path: string) => window.TTC_FILES?.[path] ?? '../' + path
const newPhotos = [
  [
    'king',
    'King Street East, 1987',
    'Steve Morgan',
    'Toronto_PCC_streetcar_with_water-filled_bumper_on_route_504_(1987).jpg',
    'Red and cream streetcar 4381 eastbound on King, displaying 504 Broadview Station.',
  ],
  [
    'humber',
    'Humber Loop, 1978',
    'Steve Morgan',
    'Night_view_of_Toronto_PCC_streetcar_at_Humber_Loop,_on_the_Queen_route_(1978).jpg',
    'A Queen streetcar glows under the overhead wires at twilight.',
  ],
  [
    'broadview',
    'Queen & Broadview, 2019',
    'ΙΣΧΣΝΙΚΑ-888',
    'Broadview_Hotel_(Toronto)_2019_with_504_Streetcars.jpg',
    'Two streetcars approach opposite sides of the red brick Broadview Hotel.',
  ],
  [
    'yonge',
    'King & Yonge, 2017',
    'TheTrolleyPole',
    'CLRV_4041_EB_at_King_%26_Yonge.jpg',
    'Streetcar 4041 on King Street at Yonge.',
  ],
  [
    'eds',
    'Bathurst station, 2016',
    'TheTrolleyPole',
    'Honest_Ed%27s_tribute_at_Bathurst_Station.jpg',
    'Hand-painted blue Bathurst lettering and yellow price cards frame the station doors.',
  ],
  [
    'columns',
    'Museum platform, 2026',
    'Dillan Payne',
    'Museum_Station_Platform,_May_22_2026_(01).jpg',
    'Sculpted columns line the centre of the Museum platform.',
  ],
  [
    'florae',
    'Florae at Chester, 2023',
    'Canmenwalker',
    '“Florae”_mosaics_and_art_glass_completed_in_2021.jpg',
    'Yellow petals overlap blue flowers in a mosaic beside the handrail.',
    'CC BY 4.0',
  ],
  [
    'spadina',
    'Spadina on Line 2',
    'Amber Dawn Pullin (go ask alice)',
    'Spadina_TTC_BD_tiles.jpg',
    'Black Spadina lettering on a pale tile wall.',
    'CC BY 2.0',
  ],
]
export const archive = [
  ...newPhotos.map(([id, caption, credit, file, alt, licence = 'CC BY-SA 4.0']) => ({
    id,
    caption,
    credit,
    alt,
    file: commons + file,
    licence,
    terms: licenceLink(licence),
    src: imagePath('transfer-images/' + id + (id === 'spadina' ? '.jpg' : '.webp')),
  })),
  ...photos.map(([id, caption, credit, licence, file, alt]) => ({
    id,
    caption: id === 'bus' ? 'Lawrence station, 2021' : caption,
    credit,
    alt,
    file: commons + file,
    licence,
    terms: licenceLink(licence),
    src: imagePath('photos/' + id + '.webp'),
  })),
]
export type Photo = (typeof archive)[number]
export const photo = (id: string) => archive.find((item) => item.id === id)!

export type Story = {
  id: string
  title: string
  place: string
  mode: 'subway' | 'streetcar' | 'bus'
  route?: string
  line?: Line
  image?: string
  deck: string
  opening: string[]
  inset:
    { photo: string; caption: string } | { graphic: 'rollsign' | 'branches' | 'pole'; caption: string }
  subhead: string
  closing: string[]
  sources: [label: string, url: string][]
}
const manual =
  'https://joeclark.org/design/signage/TTC/2015/TTCWayfindingStandardsManual_201409.pdf#page='
const reports = 'https://cdn.ttc.ca/-/media/Project/TTC/TheCoupler/Documents/Annual-Reports/'

export const stories: Story[] = [
  {
    id: 'king',
    title: 'Red Rocket',
    place: 'King',
    mode: 'streetcar',
    route: '504',
    deck: 'The black bumper on streetcar 4381 held a surprising cargo. What was water doing on the front of a 504?',
    opening: [
      'The streetcar wears its number twice. There’s a cream 4381 to the left of the headlight and another to the right. Just below them, a row of black blocks sticks out over the rails. They’re the reason to hang on to this particular photograph.',
      'Steve Morgan caught the eastbound 504 on May 4, 1987, just before it swung from King Street East onto Queen. The rounded nose belongs to a PCC, named for the Presidents’ Conference Committee that drew up the specifications. Toronto once owned 745 of them, the largest fleet in the world. The lumpy black bumper came later.',
    ],
    inset: {
      graphic: 'rollsign',
      caption: 'The destination on 4381, set in a digital reconstruction of a rollsign.',
    },
    subhead: 'The parked-car test',
    closing: [
      'The trick was to give the water a way out. A 1976 U.S. transit study shows how one version worked. A blow to the bumper popped open little plugs. Forcing water through the openings took up some of the energy of the impact. Figure 12 gives a bird’s-eye view of the test.',
      'Toronto was already trying the idea on buses in 1968. The TTC’s annual report the following year records the result. In a controlled test a bus hit the back of a parked vehicle at 15 miles an hour. Inspectors reported no damage. Thirty buses purchased that year got water-filled front bumpers.',
      'A collision takes a fraction of a second. The more revealing test for the streetcars took years. Transit Toronto’s history of the postwar PCCs records a serious corrosion problem with the water bumpers. The TTC gradually took them off.',
      'That’s what makes the date on Morgan’s picture worth a second look. Eighteen years after the TTC wrote up its bus trials, there was a streetcar with a water bumper still out working a shift on King.',
    ],
    sources: [
      ['Steve Morgan · Car 4381 on King Street East, May 1987', photo('king').file],
      [
        'U.S. Department of Transportation · Energy Absorbing Bumpers for Transit Buses, 1976, figure 12',
        'https://upload.wikimedia.org/wikipedia/commons/7/79/Energy_absorbing_bumpers_for_transit_buses_%28IA_energyabsorbingb00booz%29.pdf#page=45',
      ],
      [
        'TTC · 1969 annual report, bus bumper trials',
        reports + '1969-Annual-Report.pdf?rev=2f7ba1202b4747f297df92955299b614#page=19',
      ],
      [
        'Transit Toronto · The postwar all-electric PCCs',
        'https://transittoronto.ca/streetcar/4505.shtml',
      ],
      [
        'TTC · A history of the PCC fleet',
        'https://www.ttc.ca/news/2017/May/Take-a-TTC-trip-back-in-time',
      ],
    ],
  },
  {
    id: 'museum',
    title: 'Fine print',
    place: 'Museum',
    mode: 'subway',
    line: 1,
    deck: 'At Museum, the closer you get to the six letters on the wall, the more there is to read.',
    opening: [
      'Try reading the wall in the photograph twice. First, make the picture as small as you can. The six gold capitals still do their job. Now enlarge the picture until a single stroke of the M fills the screen. There’s a second system of writing inside it.',
      'In 2008, Museum station got new aluminum wall panels with backlit hieroglyphs inside the station name. From a train across the platform, the pattern merges into the colour of the letter. Up close, little figures resolve out of the gold.',
    ],
    inset: {
      photo: 'columns',
      caption: 'At track level, the gaps between the columns frame pieces of the name.',
    },
    subhead: 'Five pairs of columns',
    closing: [
      'Along the platform, five designs repeat in pairs. Among their models were a Wuikinuxv First Nation bear house post, a representation of Osiris from ancient Egypt and a Toltec warrior. The other two draw on the Forbidden City in Beijing and the fluting of Greek Doric columns.',
      'The Royal Ontario Museum and the Gardiner Museum worked with the TTC, the Toronto Community Foundation and Diamond Schmitt Architects on the renovation. The columns tend to get the photographs. Yet the wall may offer the closer approximation of a museum visit. You spot something from across the room and move in to study the detail.',
    ],
    sources: [
      [
        'TTC · Station spotlight on Museum',
        'https://www.ttc.ca/TheInterchange/2026/October/Station-Spotlight-Museum-Station',
      ],
      [
        'TTC Board · Arts on Track, December 2008',
        'https://cdn.ttc.ca/-/media/Project/TTC/DevProto/Documents/Home/Public-Meetings/Board/2008/December-17/Reports/Arts_on_Track_-_Univ.pdf#page=9',
      ],
    ],
  },
  {
    id: 'humber',
    title: 'Last light',
    place: 'Humber Loop',
    mode: 'streetcar',
    deck: 'A streetcar waits at dusk in 1978. Two words above the windshield explain where a trip across the city used to break in two.',
    opening: [
      'Overhead wires cut into the last blue of the sky. Below it the windows of car 4473 are bright enough to pick out the frames one by one. The headlight makes a white circle at the front. Just above the glass you can still read HUMBER and QUEEN.',
      'Steve Morgan made this photograph on July 2, 1978. It helps to take the two words separately. Queen tells you which streetcar this is. Humber tells you how far it goes. For someone riding west along the lakeshore, that distinction once meant getting off here.',
    ],
    inset: {
      photo: 'king',
      caption:
        'A later view on King, in 1987. A three-digit route number now shares the space with the destination.',
    },
    subhead: 'Change here for Long Branch',
    closing: [
      'For years the Queen and Long Branch cars met at Humber Loop. A passenger arriving from downtown could carry on west by transferring to a second car. On a route map, two lines could touch at a point barely big enough for a dot. On the ground, the connection took up a piece of your evening.',
      'On March 26, 1995, the TTC joined the services. An extension of the 501 Queen replaced the separate 507 Long Branch. For riders on a through car the loop became a place they could pass through in their seats.',
      'Look back at the light in those windows. In 1978, for the next leg of the journey, you wanted to see another set coming round the bend.',
    ],
    sources: [
      ['Steve Morgan · PCC 4473 at Humber Loop, July 1978', photo('humber').file],
      [
        'Transit Toronto · The history of the Queen streetcar',
        'https://transittoronto.ca/streetcar/4101.shtml',
      ],
    ],
  },
  {
    id: 'stgeorge',
    title: 'The missing period at St. George',
    place: 'St. George',
    mode: 'subway',
    line: 2,
    deck: 'Two copies of the same name, a few tiles apart. Only one gets a full stop.',
    opening: [
      'Start with the little name in the green strip. Read across from the S and you get ST GEORGE. A few courses of tile below it, the big version reads ST. GEORGE. There, just to the right of the T, is a perfectly visible dot.',
      'The photograph offers a good excuse to ask why the name appears twice in the first place. Watch the wall from a moving train and the small names come past in quick succession. Once you stop, you have time to find the big one through a window.',
    ],
    inset: {
      photo: 'georgewall',
      caption: 'Down the length of the Line 2 platform, the strip connects the larger names.',
    },
    subhead: 'A wall measured in train cars',
    closing: [
      'The University subway reached St. George in 1963. The Bloor–Danforth line followed in 1966. A much later document, the TTC’s 2014 signage manual, puts numbers to the rhythm visible on these older walls.',
      'For a continuous track wall, the drawing calls for at least six large names in 250-millimetre letters. Their positions correspond to the centres of stopped T1 subway cars. Above them the lettering shrinks to 100 millimetres and the minimum count jumps to eighteen.',
      'The drawing even asks for a small name directly above each large one. It makes a game of proofreading the platform almost irresistible.',
    ],
    sources: [
      ['Captmondo · Two versions of St. George on one wall', photo('stgeorge').file],
      ['TTC · Station name placement, 2014 manual, PDF sheet 79', manual + 79],
      [
        'TTC · Official subway opening dates',
        'https://www.ttc.ca/transparency-and-accountability/Operating-Statistics/Operating-Statistics---2025/Official-Opening-Dates',
      ],
    ],
  },
  {
    id: 'broadview',
    title: 'When King turns onto Queen',
    place: 'Queen & Broadview',
    mode: 'streetcar',
    route: '504',
    deck: 'Two King cars meet outside the Broadview Hotel. Neither one is on King Street.',
    opening: [
      'At the corner of Queen East and Broadview, the best way to photograph a long streetcar might be to wait for two. They approach from opposite sides of the frame, each about to take the other’s place. The brick tower marks the point where the tracks bend.',
      'The building makes an unusually good fixed point. Archibald Dingman built it in 1891 as Dingman Hall, with shops and rooms for gatherings. In 1907 it changed hands and became the New Broadview Hotel. By the time of this picture, December 23, 2019, the streetcars out front had just been through a change of their own.',
    ],
    inset: {
      graphic: 'branches',
      caption:
        'Eastbound destinations in the October 2018 service plan, illustrated with digital signs.',
    },
    subhead: 'One number, two eastern ends',
    closing: [
      'On October 7, 2018, the TTC split the 504 into two overlapping routes. The 504A ran from Dundas West station to the Distillery District via Cherry Street. The 504B connected Dufferin Gate Loop with Broadview station. Both served the busy middle of King.',
      'The split gave dispatchers shorter routes to manage and put a turning loop at one end of each. The TTC could fit several cars at those loops. At the subway terminals, each platform could take just one low-floor car at a time.',
      'For a rider headed east from downtown, the last character on the display suddenly mattered quite a lot. To catch this view of the hotel, you wanted the B.',
    ],
    sources: [
      [
        'TTC · How King service changed in October 2018',
        'https://www.ttc.ca/news/2018/September/TTC-streetcar-service-changes-coming-to-King-St',
      ],
      ['Broadview Hotel · The history of Dingman Hall', 'https://www.thebroadviewhotel.ca/about-us/'],
      [
        'Heritage Toronto · The Broadview Hotel in photographs',
        'https://www.heritagetoronto.org/explore/heritage-toronto-awards-architecture/broadview-hotel-toronto-architecture/',
      ],
    ],
  },
  {
    id: 'bathurst',
    title: 'Bathurst, by hand',
    place: 'Bathurst',
    mode: 'subway',
    line: 2,
    image: 'eds',
    deck: 'For a few weeks in 2016, a subway station borrowed the handwriting of the discount store down the street.',
    opening: [
      'Read the strip above the doors from right to left. A bus. A streetcar. The green circle of Line 2. The wheelchair symbol. Then, where you expect the straight-backed letters of a subway station, BATHURST comes skating in on a slant.',
      'TheTrolleyPole took this picture on November 2, 2016, a day after the TTC unveiled its tribute to Honest Ed’s. The store at Bloor and Bathurst was due to close in December. For anyone who knew its hand-painted price cards, the blue letters above the entrance would have been as good as a street address.',
    ],
    inset: {
      photo: 'bathurst',
      caption: 'The platform a decade later, with the letters back on the straight and narrow.',
    },
    subhead: 'An overnight paint job',
    closing: [
      'TTC employees worked with the store’s staff and volunteer sign painters. The installation went up overnight. There were puns in the windows and bits of store history on the platform walls. The marquee even made it onto the November Metropass.',
      'The commission set aside space on the concourse for a permanent display of photographs and memorabilia. The hand-painted signs were temporary. That gave the two tributes quite different audiences. You had to stop and look to take in the history downstairs. Upstairs, you could walk through the middle of it on your way to work.',
    ],
    sources: [
      [
        'TTC · The unveiling at Bathurst, November 2016',
        'https://www.ttc.ca/news/2016/November/TTCs-Bathurst-Station-pays-tribute-to-Honest-Eds',
      ],
      [
        'The Coupler · How staff put the tribute together',
        'https://coupler.ttc.ca/news/editorial/2016/nov/bathurst-station-honours-a-legendary-neighbour',
      ],
    ],
  },
  {
    id: 'bus',
    title: 'A small moon on a bus stop',
    place: 'Yonge & Lawrence',
    mode: 'bus',
    deck: 'Three routes, a four-digit stop number and a six-digit phone number. A tiny crescent tells you when to come back.',
    opening: [
      'There are two moons in this picture. One sits high on the pole beside the blue 352. The other, much farther down, is tucked under an ad for window and eavestrough cleaning. It comes with a useful legend, Blue Night Service.',
      'TheTrolleyPole photographed this stop outside Lawrence station on Boxing Day in 2021. At the top, the solid red panel for the 124 meant regular service. The outline around the 162 marked limited service. The blue 352 was the one to look for after the subway closed.',
    ],
    inset: {
      graphic: 'pole',
      caption:
        'The same stop in the 2014 manual’s proposed style. An asterisk and yellow background pick out the limited-service route. The moon survives the redesign.',
    },
    subhead: 'Which number goes where?',
    closing: [
      'The little black-and-white label brings the action down to eye level. Here, 1234 identifies the stop. The six digits after it, 898882, spell TXTTTC on a phone keypad. The TTC’s text service takes a stop number and returns arrival predictions. Add a space and a route number to narrow the reply to one bus.',
      'The crescent answers a different question. The TTC groups its overnight routes in the 300s and marks their stops in blue and white. Its Blue Night guide describes service every half-hour or better, seven nights a week.',
      'That second moon is just about where you need it when the first one is too high to read. For a trip today, check the numbers on the pole where you’re standing. This photograph records an earlier arrangement at Lawrence station.',
    ],
    sources: [
      ['TheTrolleyPole · Close-up of the stop at Lawrence', photo('bus').file],
      ['TTC · Blue Night Network', 'https://www.ttc.ca/routes-and-schedules/Blue-Night-Network'],
      [
        'TTC · Getting predictions by text and applicable charges',
        'https://www.ttc.ca/riding-the-ttc/stay-informed',
      ],
      ['TTC · Stop marker study, 2014 manual, PDF sheet 224', manual + 224],
    ],
  },
  {
    id: 'chester',
    title: 'Wildflowers under the Danforth',
    place: 'Chester',
    mode: 'subway',
    line: 2,
    image: 'florae',
    deck: 'In Katharine Harvey’s Florae, a simple grid of green tiles gives way to a tangle of trout lilies and irises.',
    opening: [
      'At the right edge of the photograph, three small words ask riders to hold the handrail. Count the straight courses of mint-green tile around them. Now try following one of those horizontal lines to the left. It disappears in a thicket of stems.',
      'The flowers in Katharine Harvey’s Florae come from plants native to the neighbourhoods around Chester station. There’s milkweed and verbena, blue flag iris and trout lily. Double exposures let a stem, a petal and the light behind them occupy the same patch of wall.',
    ],
    inset: {
      photo: 'chester',
      caption: 'A wider view of Chester’s concourse. The green tile carries through to the fare gates.',
    },
    subhead: 'A different route to the platform',
    closing: [
      'The artwork arrived as the TTC changed how riders reach the platforms at Chester. In 2020 the TTC opened two elevators, one serving each side of the tracks. The station also gained a second entrance.',
      'Harvey’s images had to work at the different speeds of a walk, an escalator ride and a wait by the elevator. Ceramic and glass mosaics reward a close look. Above the entrance a panel of art glass stretches 38 feet across and stands just three feet high.',
      'The best place to start looking might be the seam in the photograph. On either side of it, someone has built a wall out of small, hard pieces. On one side you can count every one. On the other it looks as if a breeze could move them.',
    ],
    sources: [
      [
        'TTC · Chester’s accessibility work and public art',
        'https://www.ttc.ca/news/2020/October/TTC-celebrates-accessibility-at-Wellesley-Chester-stations',
      ],
      [
        'Architect · Florae, materials and dimensions',
        'https://www.architectmagazine.com/project-gallery/chester-subway-station',
      ],
      [
        'TTC · Chester station entrances and elevators',
        'https://www.ttc.ca/subway-stations/Chester-station',
      ],
    ],
  },
  {
    id: 'yonge',
    title: 'The coolest car on King',
    place: 'King & Yonge',
    mode: 'streetcar',
    route: '504',
    deck: 'Of Toronto’s 196 Canadian Light Rail Vehicles, just one got air conditioning. Here’s how to spot it.',
    opening: [
      'On Halloween in 2017 a streetcar rolled east past the subway entrance at King and Yonge. There’s a clue to its identity printed above the destination, and another in white beneath the windshield. Cover both numbers with your fingers and you can still pick out 4041.',
      'Look along the roof. Behind the gently rounded front is a broad white hump. On a hot day in Toronto, that was the piece of equipment you wanted to see coming down the street.',
    ],
    inset: {
      photo: 'humber',
      caption:
        'An earlier generation at Humber Loop. On this PCC a row of small upper windows follows the curve of the roof.',
    },
    subhead: 'A summer trial of one',
    closing: [
      'In July 2006 CityNews reported that the TTC had put its first air-conditioned streetcar into service. Car 4041 tried out the equipment on Queen and then Spadina. The experiment never spread to the rest of the Canadian Light Rail Vehicle fleet.',
      'That left Toronto with a curious summer lottery. A rider could catch the right route, headed in the right direction, and still have to wait for one particular car to get a cooled ride.',
      'The TTC bought 196 of these short, single-bodied streetcars. The fleet made its farewell run on December 29, 2019, in the one season when it was easy to forget how much difference a box on the roof could make.',
    ],
    sources: [
      [
        'CityNews · The air conditioning trial, July 2006',
        'https://toronto.citynews.ca/2006/07/26/first-air-conditioned-ttc-streetcar-unveiled/',
      ],
      [
        'Toronto Time Machine · A history of the CLRV and car 4041',
        'https://www.torontotimemachine.ca/2020/06/the-long-light-rail-story-of-torontos.html',
      ],
      [
        'TTC · The last day of CLRV service',
        'https://www.ttc.ca/news/2019/November/TTCs-legacy-CLRV-streetcars-reach-the-end-of-the-line-on-Dec-29',
      ],
    ],
  },
]
export const covers = stories.slice(0, 3)
export const issue = [...stories.slice(3), ...covers]
export const stops = [
  {
    name: 'Ossington',
    id: 'ossington',
    note: 'The upper band reverses the colours of the big name below. Look for pale letters on brown above the dark letters on the light wall.',
    source: photo('ossington').file,
    link: 'See the original tiles',
  },
  {
    name: 'Christie',
    id: 'christie',
    note: 'On October 15, 1976, a fire broke out in the last car of a Bloor–Danforth train. Passengers got off safely at Christie. The TTC recorded the incident in its annual report.',
    source: reports + '1976-Annual-Report.pdf?rev=eab513ae8adb42c59fe8e1ad5820ba0a#page=17',
    link: 'Read the 1976 report',
  },
  {
    name: 'Bathurst',
    id: 'bathurst',
    note: 'The cool blue band runs the length of the platform. For a few weeks in 2016, a very different shade of blue greeted riders upstairs in the handwriting of Honest Ed’s.',
    source: '#story/bathurst',
    link: 'Read Bathurst, by hand',
  },
  {
    name: 'Spadina',
    id: 'spadina',
    note: 'Two moving walkways once helped riders make the long transfer between lines here. Installed in 1978, each measured 450 feet, just shy of a subway platform.',
    source:
      'https://pw.ttc.ca/-/media/Project/TTC/DevProto/Documents/Home/Public-Meetings/Board/2004/February-25/Other/Spadina_Moving_Walkw.pdf#page=1',
    link: 'Read the 2004 walkway report',
  },
  {
    name: 'St. George',
    id: 'georgewall',
    note: 'The University line reached this station three years before Bloor–Danforth opened in 1966. Down on Line 2, even the punctuation on the platform walls has a story.',
    source: '#story/stgeorge',
    link: 'Read The missing period',
  },
] as const
