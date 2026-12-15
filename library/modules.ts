/** §2.6.3, PDF sheet 29. All dimensions in mm except the four type sizes in points.
 * Station sizes are omitted below a 250 mm module.
 */
export const modules: readonly [
  height: number,
  symbol: number,
  station: number | null,
  line: number,
  twoLine: number,
  small: number,
  stationPt: number | null,
  linePt: number,
  twoLinePt: number,
  smallPt: number,
][] = [
  [400, 300, 162, 215, 106, 71, 660, 848, 410, 274],
  [350, 262, 141, 188, 93, 62, 577, 742, 359, 240],
  [300, 225, 121, 161, 80, 53, 495, 636, 307, 205],
  [275, 206, 111, 148, 73, 49, 454, 583, 282, 188],
  [250, 187, 101, 134, 66, 44, 412, 530, 256, 171],
  [225, 169, null, 121, 60, 40, null, 477, 231, 154],
  [200, 150, null, 107, 53, 35, null, 424, 205, 137],
  [175, 131, null, 94, 47, 31, null, 371, 179, 120],
  [150, 112, null, 81, 40, 27, null, 318, 154, 103],
]
