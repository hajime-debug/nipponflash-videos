"""Après l'étape voix : ramène les silences trop longs à `max` secondes et impose une pause avant certains mots, sans étirer la voix ; recale les mots.
usage : python3 toon/scripts/silences_nf.py <nom> [max=0.5] [mot#rang:pause ...]   ex. ramen160 0.48 "Cent#1:0.6"  (idempotent : repart de voice_ref.wav)"""
import sys, json, os, shutil, numpy as np, soundfile as sf
N = sys.argv[1]; M = float(sys.argv[2]); B = f"build_{N}"; WJ = f"toon/src/shorts/{N}-words.json"
if not os.path.exists(f"{B}/voice_ref.wav"): shutil.copy(f"{B}/voice.wav", f"{B}/voice_ref.wav"); shutil.copy(WJ, f"{B}/words_ref.json")
y, sr = sf.read(f"{B}/voice_ref.wav", dtype="float32"); W = json.load(open(f"{B}/words_ref.json", encoding="utf-8"))
h = int(.01 * sr); e = np.array([np.sqrt(np.mean(y[i:i + h] ** 2)) for i in range(0, len(y) - h, h)]); q = e < 10 ** (-38 / 20)
R = []; i = 0
while i < len(q):
    if q[i]:
        j = i
        while j < len(q) and q[j]: j += 1
        if (j - i) * .01 > .12: R.append([i * .01, j * .01])
        i = j
    else: i += 1
want = {}
for a in sys.argv[3:]:
    w, p = a.rsplit(":", 1); w, n = w.split("#"); t = [x["a"] for x in W if x["w"].lower().startswith(w.lower())][int(n) - 1]
    k = min(range(len(R)), key=lambda k: abs(R[k][1] - t)); want[k] = float(p)
cuts = []; parts = []; pos = 0.0
for k, (a, b) in enumerate(R):
    d = b - a; nd = want.get(k, min(d, M) if a > .05 else d)
    if abs(nd - d) < .01: continue
    m = (a + b) / 2; parts.append((pos, m - max(0, d - nd) / 2)); 
    if nd > d: parts.append(nd - d)
    pos = m + max(0, d - nd) / 2; cuts.append((m, nd - d))
parts.append((pos, len(y) / sr)); out = []
for p in parts: out.append(np.zeros(int(p * sr), np.float32) if isinstance(p, float) else y[int(p[0] * sr):int(p[1] * sr)])
o = np.concatenate(out); sf.write(f"{B}/voice.wav", o, sr)
f = lambda t: round(t + sum(d for m, d in cuts if t > m), 3)
for x in W: x["a"], x["b"] = f(x["a"]), f(x["b"])
json.dump(W, open(WJ, "w", encoding="utf-8"), ensure_ascii=False); print("voix", round(len(y) / sr, 2), "->", round(len(o) / sr, 2), "fin des mots", W[-1]["b"])
