"""Compare every released numbered SVG with an independent PDFium page raster."""
import base64
from io import BytesIO
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np
from PIL import Image
from digitize import SHA, collect, pdf, face_art, EXAMPLES

source = Path(sys.argv[1])
assert hashlib.sha256(source.read_bytes()).hexdigest() == SHA
doc = pdf.PdfDocument(source)
_, boxes = collect(doc)
_, signs, rooms = face_art(doc)
for key, box in signs.items():
    boxes[key] = box
    if key in rooms:
        page, l, t, r, b = box
        boxes[key+'-symbol'] = [page,l,t,r,t+r-l]
for key, (n, _, *box) in EXAMPLES.items():
    boxes[key]=[n,*box]
with TemporaryDirectory() as tmp:
    path = Path(tmp) / 'rendered.json'
    subprocess.run(['node', 'scripts/render-graphics.mjs', str(path)], check=True)
    images = json.loads(path.read_text())
assert images.keys() == boxes.keys()
last = 0
errors = {}
for code, (n, *bounds) in boxes.items():
    if n != last:
        reference = doc[n-1].render(scale=6).to_pil()
        last = n
    svg = Image.open(BytesIO(base64.b64decode(images[code]))).convert('RGB')
    crop = reference.crop(tuple(round(x*6) for x in bounds)).convert('RGB')
    crop = crop.resize(svg.size, Image.Resampling.LANCZOS)
    # Exclude crop marks and the cyan trim lines on the manual's white plates.
    # RGB swatches differ from the preview inks, so compare shape and weight
    # allowing for the two renderers' edge rasterization.
    def samples(image):
        return np.asarray(image, dtype=float)[3:-3, 3:-3]
    diff = abs(samples(crop) - samples(svg))
    errors[code] = float(diff.mean())

print(f'{len(errors)} plates. Mean absolute channel difference {np.mean(list(errors.values())):.2f} / 255')
for code in sorted(errors, key=errors.get, reverse=True)[:10]:
    print(f'{code}   {errors[code]:.2f}')

assert max(errors.values()) < 18, 'Inspect outlying plates against their source sheets'
