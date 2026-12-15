export const commons = 'https://commons.wikimedia.org/wiki/File:'
export const photos = [
  [
    'stgeorge',
    'St. George',
    'Captmondo',
    'Public domain',
    'StGeorge_Subway_Tiling_TTC.jpg',
    'Green trim above the station name and a small pictorial crest.',
    'Look for the difference between the period in the larger name and its absence in the strip. The crest belongs to a wayfinding trial at St. George.',
  ],
  [
    'christie',
    'Christie',
    'fdenardo1 (Frank Deanrdo)',
    'CC BY 2.0',
    'Christie_TTC_platform_wall.jpg',
    'A platform wall with dark lettering on warm ceramic tiles.',
    'The letters cross the vertical joints. The tile grid stays regular regardless of where a stroke lands. Artificial light gives the peach glaze a yellow cast here.',
  ],
  [
    'ossington',
    'Ossington',
    'Secondarywaltz',
    'Public domain',
    'Ossington_TTC_tiles.JPG',
    'Ossington in brown above and below on a white tiled wall.',
    'The two names differ in scale and contrast. Notice how the lighter trim lettering reverses the dark-on-light relationship below it.',
  ],
  [
    'bathurst',
    'Bathurst',
    'Dillan Payne',
    'CC BY-SA 4.0',
    'Bathurst_Station_Platform,_November_21_2026_(01).jpg',
    'A deep view along the platform and blue-grey tiled wall.',
    'The band remains visible far down the platform, where individual letters are hard to distinguish. The larger lettering sits several courses below.',
  ],
  [
    'coxwell',
    'Coxwell',
    'Secondarywaltz',
    'CC BY-SA 4.0',
    'Coxwell_TTC_platform_EXIT_sign.JPG',
    'A black exit sign with a right arrow below the blue Coxwell band.',
    'An older black exit marker shares the wall grid with the station name. Its white capitals predate the red panel used in the digital example.',
  ],
  [
    'leslie',
    'Leslie',
    'Claire’s Canadian Art History Journal',
    'CC BY 3.0',
    'Leslie_TTC_station_Micah_Lexier_ampersand_tiles.jpg',
    'A grid of handwritten Sheppard and Leslie names.',
    'In Micah Lexier’s work the handwriting changes from tile to tile. The ampersand and alignment keep the wall coherent. The library avoids applying a uniform Line 2 pattern here.',
  ],
  [
    'museum',
    'Museum',
    'BuBZ',
    'CC0',
    'TTC_Museum_Station_Platform_Wall.jpg',
    'Oversized patterned gold letters on the Museum platform.',
    'Each letter becomes a surface for illustration. This example separates station-specific artwork from the smaller, functional labels used to give directions.',
  ],
  [
    'chester',
    'Chester',
    'Canmenwalker',
    'CC BY 4.0',
    'Chester_Station_Concourse_2023.jpg',
    'Concourse with fare gates, ceiling signs and green tile.',
    'Wayfinding panels sit over the decision point. The surrounding tiles identify the station while the suspended signs guide the next action.',
  ],
  [
    'bus',
    'Surface stop',
    'TheTrolleyPole',
    'CC BY-SA 4.0',
    'TTC_bus_stop_898882.jpg',
    'A cylindrical red and white TTC pole carrying three routes.',
    'The red cap identifies the operator. Service numbers read downwards, with the stop identifier near eye level. This older arrangement differs from the proposed 2014 modules.',
  ],
  [
    'georgewall',
    'St. George platform',
    'Dillan Payne',
    'CC BY-SA 4.0',
    'St._George_Subway_Station_Line_2_Platform,_December_12_2025.jpg',
    'A view down the Line 2 platform at St. George.',
    'Compare the scale of the wall name with the overhead signs. A rider looking across the tracks reads a much larger label than someone walking beneath the fascia.',
  ],
]
export function licenceLink(license: string) {
  if (license === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/'
  if (license === 'Public domain') return 'https://creativecommons.org/publicdomain/mark/1.0/'
  return (
    'https://creativecommons.org/licenses/' +
    license.split(' ')[1].toLowerCase() +
    '/' +
    license.split(' ')[2] +
    '/'
  )
}
