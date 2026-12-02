import numpy as np, soundfile as sf, sys, json
dur = sum(x["dur"] for x in json.load(open(f"{sys.argv[1]}/timings.json"))) + 0.5
sr = 44100
n = int(dur * sr)
out = np.zeros(n)
bpm = 112; beat = 60 / bpm; step = beat / 2
scale = [62, 64, 67, 69, 71, 74, 76, 79]  # pentatonique majeure (ré)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
rng = np.random.default_rng(7)
pattern = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 5, 7, 5, 4, 2]
def note(t0, freq, length, vol, kind="pluck"):
    i0 = int(t0 * sr); L = int(length * sr)
    if i0 >= n: return
    L = min(L, n - i0); tt = np.arange(L) / sr
    if kind == "pluck":
        w = 0.6 * np.sin(2 * np.pi * freq * tt) + 0.25 * np.sin(4 * np.pi * freq * tt) + 0.1 * np.sign(np.sin(2 * np.pi * freq * tt))
        env = np.exp(-tt * 7) * np.minimum(1, tt * 200)
    elif kind == "bass":
        w = np.sin(2 * np.pi * freq * tt) + 0.3 * np.sin(4 * np.pi * freq * tt); env = np.exp(-tt * 4) * np.minimum(1, tt * 100)
    else:  # hat
        w = rng.standard_normal(L); env = np.exp(-tt * 60)
    out[i0:i0 + L] += vol * w * env
t, k = 0.0, 0
bassline = [50, 50, 55, 57]
while t < dur:
    bar = int(t / (beat * 4))
    note(t, f(scale[pattern[k % 16]] + (12 if (k // 16) % 4 == 3 else 0)), step * 1.8, 0.16)
    if k % 2 == 0: note(t, f(bassline[bar % 4] - 12), beat * 0.9, 0.22, "bass")
    if k % 2 == 1: note(t, 0, 0.05, 0.035, "hat")
    t += step; k += 1
fade = int(1.5 * sr); out[-fade:] *= np.linspace(1, 0, fade)
out /= np.max(np.abs(out)) + 1e-9
sf.write(f"{sys.argv[1]}/music.wav", (out * 0.9).astype(np.float32), sr)
print("ok", round(dur, 1))
