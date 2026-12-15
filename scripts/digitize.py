"""Digitize the numbered graphic plates of the September 2014 TTC manual.
Run from the repo root with Python 3.12 and pypdfium2==5.13.0.
Only the graphic cells are imported. No pages or font files are embedded.
"""
import ctypes as ct
import hashlib
import json
import re
import sys
from pathlib import Path

import pypdfium2 as pdf
import pypdfium2.raw as api


PAGES = [*range(32, 40), *range(42, 57), 60, 62, 63, 66]
SHA = '6a1263ca3b9bd0899815d9c4203ca90ec5ec7d2c3a4d38d56b2a88a10bd35208'
# A few printed captions conflict with the drawings. Preserve the printed ID.
NAMES = { 'G-04-D013': 'Subway permitted', 'G-04-D014': 'Subway restricted',
    'G-03-D011': 'Ontario Science Centre',
    'G-03-C004': 'York Region Transit – VIVA',
    'G-03-C006': 'York Region Transit – YRT and VIVA',
    'G-01-A013': 'Straight up – right turn',
    'G-01-A027': 'Straight right – diagonal right up',
    'G-01-A101': 'Diagonal lower left',
    'G-04-A001': 'Wheelchair accessible',
    'G-04-A101': 'Wheelchair accessible',
}


def objects(page):
    text = page.get_textpage()
    for obj in page.get_objects():
        x, b, r, t = obj.get_bounds()
        s = ''
        if obj.type == api.FPDF_PAGEOBJ_TEXT:
            obj.textpage = text
            s = obj.extract().strip().replace('ﬁ', 'fi').replace('ﬂ', 'fl')
        yield x, 792-t, r, 792-b, s, obj


def labels(n, items):
    text = [((l+r)/2, t, s) for l, t, r, b, s, obj in items if s]
    for x, y, code in sorted(text, key=lambda a: (round(a[1]/6), a[0])):
        if n == 46 and re.fullmatch(r'C03[1-6]', code):
            # The final row on this sheet uses five separate PDF text runs per ID.
            code, x = 'G-04-' + code, x-9
        if not re.fullmatch(r'G-0\d-[A-Z]\d{3}', code):
            continue
        if code == 'G-01-A101':
            x = 140
        words = [s for cx, cy, s in sorted(text, key=lambda a: (round(a[1]/3), a[0]))
                 if y+3 < cy < y+36 and abs(cx-x) < 35 and not s.startswith('G-')]
        title = ' '.join(words).split(' Size:')[0]
        title = re.sub(r'fi (?=[a-z])', 'fi', title)
        for typo, replacement in [('Commision','Commission'), ('Commicion','Commission'),
                                  ('Inmediate','Immediate'), ('Tranfer','Transfer'),
                                  ('Gloggles','Goggles'), ('- Spadina','-Spadina'),
                                  ('Background-2','Background - 2'), ('\xad','–')]:
            title = title.replace(typo, replacement)
        yield code, x, y, NAMES.get(code, title)


def colour(obj, outline=False):
    rgba = [ct.c_uint() for _ in range(4)]
    read = api.FPDFPageObj_GetStrokeColor if outline else api.FPDFPageObj_GetFillColor
    assert read(obj, *rgba)
    return ''.join('%02x' % i.value for i in rgba[:3])


def segments(obj, glyph=False):
    count = api.FPDFGlyphPath_CountGlyphSegments if glyph else api.FPDFPath_CountSegments
    get = api.FPDFGlyphPath_GetGlyphPathSegment if glyph else api.FPDFPath_GetPathSegment
    xy = [ct.c_float(), ct.c_float()]
    for i in range(count(obj)):
        seg = get(obj, i)
        assert api.FPDFPathSegment_GetPoint(seg, *xy)
        yield 'LCM'[api.FPDFPathSegment_GetType(seg)], xy[0].value, xy[1].value
        if api.FPDFPathSegment_GetClose(seg):
            yield 'Z', 0, 0


def shape(obj):
    fill, stroke, weight = ct.c_int(), ct.c_int(), ct.c_float()
    api.FPDFPath_GetDrawMode(obj, fill, stroke)
    api.FPDFPageObj_GetStrokeWidth(obj, weight)
    matrix = obj.get_matrix()
    path = [(op, u, 792-v) for op, x, y in segments(obj)
            for u, v in [matrix.on_point(x, y)]]
    return (colour(obj) if fill.value else '', path, fill.value == 1,
            colour(obj, True) if stroke.value else '', weight.value * abs(matrix.a or matrix.b))


def lettering(obj):
    # Trace only the characters printed in the example (e.g. the numbers on a pole).
    tp = obj.textpage
    font = obj.get_font()
    size = obj.get_font_size() * obj.get_matrix().a
    path = []
    for i in range(tp.count_chars()):
        cx, cy = ct.c_double(), ct.c_double()
        api.FPDFText_GetCharOrigin(tp, i, cx, cy)
        u, v = cx.value, 792-cy.value
        # The side bearing of an isolated numeral can be larger than the
        # gap to its neighbour. Match the actual PDF text run by identity.
        owner = api.FPDFText_GetTextObject(tp, i)
        if ct.cast(owner, ct.c_void_p).value != ct.cast(obj.raw, ct.c_void_p).value:
            continue
        char = api.FPDFText_GetUnicode(tp, i)
        if char < 33:
            continue
        glyph = api.FPDFFont_GetGlyphPath(font, char, size)
        if glyph:
            path.extend((op, u+x*size, v-y*size) for op, x, y in segments(glyph, True))
    return colour(obj), path, False, '', 0


def bounds(shape):
    points = [(x, y) for op, x, y in shape[1] if op != 'Z']
    x, y = zip(*points)
    return min(x), min(y), max(x), max(y)


def encode(item, left, top, scale):
    fill, path, even, stroke, weight = item
    parts, prev, c = [], '', 0
    for op, x, y in path:
        if op == 'Z':
            parts.append('Z')
        else:
            if op != prev or op == 'M':
                parts.append(op)
            else:
                parts.append(' ')
            parts.append(f'{round((x-left)*scale)} {round((y-top)*scale)}')
        if op == 'C':
            c += 1
        prev = op
    assert c % 3 == 0
    result = [fill, ''.join(parts), int(even)]
    if stroke:
        result.extend([stroke, round(weight*scale, 2)])
    return result


def plate(n, items, code, x, y):
    wide = n in (36, 37) and code not in ('G-03-B001', 'G-03-B002', 'G-03-B003')
    half, depth = (34, 72)
    if code == 'G-03-D023':
        x, half = 478, 63
    if wide:
        half = 62 if code[-3:] in ('006','007','010','016','017','020','024','025','027') or code=='G-03-B010' else 47 if code[-3:] in ('004','005','009','014','015','019') else 34
    if n == 62:
        half, depth = 52, 112
    if n == 63 and y > 220:
        depth = 59
    if n == 66 and y > 580:
        depth = 56 if y < 650 else 38
    vectors = []
    for l, t, r, b, txt, obj in items:
        if not (x-half-4 < l and r < x+half+4 and y-depth-3 < t and b < y-1):
            continue
        if obj.type == api.FPDF_PAGEOBJ_PATH:
            item = shape(obj)
            # Exclude cyan trimming guides and hairlines surrounding the sample background.
            if not item[0] and r-l > 59 and b-t > 55:
                continue
        elif txt:
            item = lettering(obj)
        else:
            continue
        if item[1]:
            vectors.append(item)
    assert vectors, (code, x, y)
    dark = False
    first = vectors[0]
    l, t, r, b = bounds(first)
    if first[0] == '231f20' and r-l > 29 and len(first[1]) <= 6 and n != 62:
        dark = True
        vectors.pop(0)
    else:
        # Tight light plates, including outlined variants. Do not trim to the inner glyph.
        boxes = [bounds(a) for a in vectors]
        l, t = min(z[0] for z in boxes), min(z[1] for z in boxes)
        r, b = max(z[2] for z in boxes), max(z[3] for z in boxes)
        if n in (36, 37, 39, 49, 51, 52, 53) and r-l < 60 and b-t < 60:
            l, t, r, b = x-32, y-68, x+30, y-6
    assert vectors, code
    scale = 1000/(r-l)
    return [round((b-t)*scale), int(dark), [encode(a, l, t, scale) for a in vectors]], [l,t,r,b]


def collect(doc):
    result, positions = {}, {}
    for n in PAGES:
        page = doc[n-1]
        items = list(objects(page))
        for code, x, y, label in labels(n, items):
            key = code
            if code == 'G-04-D128':
                key += '-car' if x < 330 else '-platform'
            assert key not in result and label, (n, key)
            drawing, box = plate(n, items, code, x, y)
            result[key] = [label, n, *drawing]
            positions[key] = [n,*box]
    assert len(result) == 600
    return result, positions



# Finished examples are separate from the numbered library. On PDF sheet 61
# the numbers under the left sample identify text modules, not complete signs.
EXAMPLES = {
    'yongeUniversity': (25, 'Yonge–University–Spadina Line', 109.2,328.6,327.4,372.5),
    'bloorDanforth': (25, 'Bloor–Danforth Line', 337.1,328.6,555.3,372.2),
    'scarborough': (25, 'Scarborough Line',109.2,380.3,327.4,424),
    'sheppard': (25, 'Sheppard Line',337.1,380.3,555.3,424),
    'buses': (25, 'Buses 26 Dupont, 35 Jane and 55 Warren Park',109,474,380,551),
    'streetcars': (25, 'Streetcars 509 Harbourfront and 510 Spadina',109,601,380,679),
    'jane': (61, 'Jane, accessible, Line 2, buses',185.8,195.4,555,248.2),
    'elevator': (61, 'Elevator',185.9,287.5,555.1,340.2),
    'queen': (61, 'Streetcars eastbound, Queen Street West, upper left',185.9,379.5,555.1,432.2),
    'westbound': (61, 'Westbound, Sheppard Line, right',185.9,471.5,555.1,524.2),
    'southbound': (61, 'Elevator to southbound platform',185.9,563.5,555.1,616.2),
    'parking': (61, 'Royal York Road east side, Bloor Street West north side, commuter parking',185.9,655.5,555.1,708.2),
    'street': (67, 'Street, buses and eastbound trains ahead, exit right',108.9,229.1,555.3,269.7),
    'yongeExit': (67, 'Exit left to Yonge Street',108.8,438,392.7,478.6),
    'woodbineExit': (67, 'Exit right to Woodbine Avenue',273.2,504.9,555.3,545.5),
}


def examples(doc):
    out = {}
    for key, (n, name, x, y, right, bottom) in EXAMPLES.items():
        scale = 4000/(right-x)
        shapes = []
        for l, t, r, b, s, obj in objects(doc[n-1]):
            if not (x-1 < l and y-1 < t and r < right+1 and b < bottom+1):
                continue
            if obj.type == api.FPDF_PAGEOBJ_PATH:
                item = shape(obj)
                if not item[0] and b-t > 5:
                    continue
            elif s:
                item = lettering(obj)
            else:
                continue
            if item[1]:
                shapes.append(encode(item,x,y,scale))
        out[key] = [name,n,round((bottom-y)*scale),1,shapes,4000]
    return out


def face_art(doc):
    import sign_faces
    result, positions = {}, {}
    room_layers = {}
    for n in sign_faces.PAGES:
        page = doc[n-1]
        items = list(objects(page))
        for code, name, (left, top, right, bottom) in sign_faces.windows(n, items):
            shapes = []
            trim = None
            for x, y, r, b, text, obj in items:
                if x < left or y < top or r > right or b > bottom:
                    continue
                if obj.type == api.FPDF_PAGEOBJ_PATH:
                    layer = shape(obj)
                    if layer[3] == '00aeef' and not layer[0] and r-x > 100:
                        trim = (x+1, y+1, r-1, b-1)
                        continue
                elif text and not obj.get_font().get_base_name().startswith('Franklin'):
                    layer = lettering(obj)
                else:
                    continue
                if layer[1]:
                    shapes.append(layer)
            assert shapes, (code, n)
            boxes = [bounds(a) for a in shapes]
            l, t = min(z[0] for z in boxes), min(z[1] for z in boxes)
            r, b = max(z[2] for z in boxes), max(z[3] for z in boxes)
            if trim:
                l, t, r, b = trim
            # White stock remains white when placed over a dark UI.
            if trim or code.startswith(('B-07', 'B-09')):
                paper = [('M', l, t), ('L', r, t), ('L', r, b), ('L', l, b), ('Z', 0, 0)]
                shapes.insert(0, ('ffffff', paper, False, '', 0))
            if code.startswith('A-20'):
                # The top square is also a useful standalone room symbol. Keep
                # ink order and omit the physical stock and the caption below.
                assert trim
                icons = [a for a in shapes[1:] if bounds(a)[3] < t + (r-l) + 0.5]
                assert icons
                shapes = [a for a in shapes if a not in icons] + icons
                room_layers[code] = len(icons)
            scale = 4000/(r-l)
            assert code not in result
            result[code] = [name, n, round((b-t)*scale), 0,
                            [encode(a, l, t, scale) for a in shapes], 4000]
            positions[code] = [n, l, t, r, b]
    assert len(result) == 289 and len(room_layers) == 70
    return result, positions, room_layers


if __name__ == '__main__':
    source = Path(sys.argv[1])
    assert hashlib.sha256(source.read_bytes()).hexdigest() == SHA, 'Use the September 2014 PDF'
    doc = pdf.PdfDocument(source)
    data, boxes = collect(doc)
    import sign_faces
    faces, locations, room_layers = face_art(doc)
    sign_faces.records(doc, faces, objects, room_layers)
    data.update(faces)
    boxes.update(locations)
    with open('library/exampleData.ts','w') as out:
        out.write('// Generated by scripts/digitize.py. Finished sign examples.\n')
        out.write("import type {Plate} from './graphicData.js'\n")
        out.write('export const signExamples: Record<string, Plate> = {\n')
        for key, value in examples(doc).items():
            out.write(f'  "{key}": ' + json.dumps(value, ensure_ascii=False, separators=(',', ':')) + ',\n')
        out.write('}\n')
    if len(sys.argv) > 2:
        Path(sys.argv[2]).write_text(json.dumps(boxes))
    with open('library/graphicData.ts', 'w') as out:
        out.write('// TTC Wayfinding Standards, September 2014. Generated by scripts/digitize.py.\n')
        out.write('export type Layer = [fill:string, path:string, evenOdd:number, stroke?:string, weight?:number]\n')
        out.write('export type Plate = [name:string, page:number, height:number, dark:number, layers:Layer[], width?:number]\n')
        out.write('export const plates: Record<string, Plate> = {\n')
        for key, value in data.items():
            out.write(f'  "{key}": ' + json.dumps(value, ensure_ascii=False, separators=(',', ':')) + ',\n')
        out.write('}\n')

    # Keep the entire reference collection out of the common component import.
    core = ('G-01-', 'G-02-', 'G-03-A002', 'G-03-A003', 'G-04-A', 'G-04-B00',
            'G-04-B010', 'G-04-B011', 'G-04-B025', 'G-04-B20', 'G-04-B211',
            'G-04-B212', 'G-04-B213', 'G-04-B227', 'G-08-A00', 'G-09-A00', 'G-09-A01')
    with open('library/coreData.ts', 'w') as out:
        out.write('// Generated by scripts/digitize.py. Common sign drawings only.\n')
        out.write("import type {Plate} from './graphicData.js'\n")
        out.write('export const core: Record<string, Plate> = {\n')
        for key, value in data.items():
            if key.startswith(core):
                out.write(f'  "{key}": ' + json.dumps(value, ensure_ascii=False, separators=(',', ':')) + ',\n')
        out.write('}\n')
    with open('src/graphicIndex.ts','w') as out:
        out.write('// Generated by scripts/digitize.py. Search without loading the SVG paths.\n')
        out.write('export const graphicIndex:Record<string,string> = {\n')
        for key, value in data.items():
            out.write(f'  "{key}": ' + json.dumps(value[0], ensure_ascii=False) + ',\n')
        out.write('}\n')
