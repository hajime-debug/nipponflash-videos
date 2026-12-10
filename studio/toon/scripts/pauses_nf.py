# Laisse respirer la voix (skill shorts-animes : 0,25 à 0,45 s avant une chute ou après une révélation) :
# ajoute un silence après chaque phrase de build_<nom>/voice.wav et décale timings.json en conséquence.
# usage : python3 scripts/pauses_nf.py ../build_<nom> [pause_s=0.3] [index:pause ...]   (index = n° de phrase, pause APRÈS elle)
# Idempotent : garde voice_brut.wav / timings_brut.json et repart toujours d'eux.
import sys, json, os, shutil, numpy as np, soundfile as sf
B = sys.argv[1]; base = float(sys.argv[2]) if len(sys.argv) > 2 and ":" not in sys.argv[2] else 0.3
spec = {int(a.split(":")[0]): float(a.split(":")[1]) for a in sys.argv[2:] if ":" in a}
if not os.path.exists(f"{B}/voice_brut.wav"):
    shutil.copy(f"{B}/voice.wav", f"{B}/voice_brut.wav"); shutil.copy(f"{B}/timings.json", f"{B}/timings_brut.json")
y, sr = sf.read(f"{B}/voice_brut.wav", dtype="float32"); tm = json.load(open(f"{B}/timings_brut.json", encoding="utf-8"))
parts, shift, new = [], 0.0, []
for i, sc in enumerate(tm):
    a, b = int(sc["start"] * sr), int((sc["start"] + sc["dur"]) * sr)
    add = spec.get(i, base) if i < len(tm) - 1 else 0.0
    parts.append(y[a:b]); parts.append(np.zeros(int(add * sr), np.float32))
    sc2 = dict(sc, start=sc["start"] + shift, dur=sc["dur"] + add, speech_start=sc["speech_start"] + shift,
               lines=[dict(l, t=l["t"] + shift) for l in sc["lines"]])
    new.append(sc2); shift += add
parts.append(y[int((tm[-1]["start"] + tm[-1]["dur"]) * sr):])
out = np.concatenate(parts); sf.write(f"{B}/voice.wav", out, sr)
json.dump(new, open(f"{B}/timings.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("voix", round(len(y) / sr, 2), "->", round(len(out) / sr, 2), "s")
