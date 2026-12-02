import sys, glob
from PIL import Image
B = sys.argv[1]; suf = sys.argv[2] if len(sys.argv) > 2 else 'b'
fs = sorted(glob.glob(f'{B}/still_*_{suf}.jpg'))
W = Image.new('RGB', (200 * 8, 356 * 2))
for i, f in enumerate(fs[:16]): W.paste(Image.open(f).resize((200, 356)), ((i % 8) * 200, (i // 8) * 356))
W.save(f'{B}/sheet_{suf}.jpg', quality=80)
