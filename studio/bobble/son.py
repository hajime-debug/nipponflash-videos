# mixe voix + musique procédurale (audio2.py) + bruitages -> mix.wav
import sys, json, os, re, numpy as np, soundfile as sf
B = sys.argv[1]; ST = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ev = json.load(open(f"{B}/ev.json")); st = json.load(open(f"{B}/s2.json"))
json.dump([dict(start=0, dur=ev["fin"], lines=[])], open(f"{B}/_t.json", "w")); src = open(f"{ST}/audio2.py", encoding="utf-8").read().replace("timings.json", "_t.json")
src = re.split(r"\n(?=for |story_sfx|sfx ?=|fx ?=)", src.split("# ---------------- bruitages")[0])[0] if False else src
sys.argv = ["audio2.py", f"{B}/s2.json", B]; g = {"__name__": "x", "__file__": f"{ST}/audio2.py"}; exec(compile(src, "audio2.py", "exec"), g)
SR = 44100; m, sr = sf.read(f"{B}/music.wav"); m = m.mean(1) if m.ndim > 1 else m; v, vr = sf.read(f"{B}/voix.wav"); n = int(ev["fin"] * SR); v = np.interp(np.arange(int(len(v) * SR / vr)) * vr / SR, np.arange(len(v)), v)
fit = lambda x: np.pad(x, (0, max(0, n - len(x))))[:n]; v, m = fit(v), fit(m); v /= max(1e-6, np.abs(v).max()); m /= max(1e-6, np.abs(m).max()); env = np.convolve(np.abs(v), np.ones(6000) / 6000, "same"); fx = np.zeros(n + SR * 4)
for name, t, vol in ev["ev"]:
    f = g.get("s_" + name); assert f, f"bruitage inconnu : {name}"; x = np.asarray(f(), float); x = x / max(1e-6, np.abs(x).max()); i = max(0, int(t * SR)); x = x[:len(fx) - i]; fx[i:i + len(x)] += x * vol * .5
sf.write(f"{B}/mix.wav", np.tanh(.85 * v + .2 * m * (1 - .55 * np.minimum(1, env * 9)) + .55 * fx[:n]), SR)
