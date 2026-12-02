import sys, glob
from PIL import Image
B = sys.argv[1]; suf = sys.argv[2] if len(sys.argv) > 2 else 'b'
fs = sorted(glob.glob(f'{B}/still_*_{suf}.jpg'))
cols = 6; rows = (len(fs) + cols - 1) // cols
W = Image.new('RGB', (180 * cols, 320 * rows))
for i, f in enumerate(fs): W.paste(Image.open(f).resize((180, 320)), ((i % cols) * 180, (i // cols) * 320))
W.save(f'{B}/sheet_{suf}.jpg', quality=85)
