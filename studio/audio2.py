"""Musique procédurale (par style) + piste de bruitages.
usage: python3 audio2.py story.json builddir
story["music"] in: upbeat, school, island, disco, ninja, suspense, action
scene "sfx": [["ding", 0.5], ...]  (0.5 = fraction de la scène ; nombre > 1.5 = secondes)
"""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter

story = json.load(open(sys.argv[1], encoding="utf-8"))
B = sys.argv[2]
tm = json.load(open(f"{B}/timings.json"))
SR = 44100
DUR = sum(x["dur"] for x in tm) + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(11)
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda L: np.arange(int(L * SR)) / SR

def bp(x, lo, hi, o=2):
    b, a = butter(o, [lo / (SR / 2), min(hi / (SR / 2), 0.99)], "band"); return lfilter(b, a, x)
def lp(x, f, o=2):
    b, a = butter(o, min(f / (SR / 2), 0.99)); return lfilter(b, a, x)
def hp(x, f, o=2):
    b, a = butter(o, f / (SR / 2), "high"); return lfilter(b, a, x)
def add(buf, t0, sig, vol=1.0):
    i = int(t0 * SR)
    if i >= len(buf) or i < 0: return
    L = min(len(sig), len(buf) - i); buf[i:i + L] += vol * sig[:L]

# ---------------- instruments ----------------
def pluck(f, L, bright=1.0):
    t = T(L); w = np.sin(2 * np.pi * f * t) + 0.35 * bright * np.sin(4 * np.pi * f * t) + 0.12 * bright * np.sin(6 * np.pi * f * t)
    return w * np.exp(-t * 6) * np.minimum(1, t * 300)
def marimba(f, L):
    t = T(L); return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)) * np.exp(-t * 5) * np.minimum(1, t * 500)
def bell(f, L):
    t = T(L); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 3), (2.76, 0.4, 6), (5.4, 0.2, 10), (8.9, 0.1, 16)])
def saw(f, t): return 2 * ((f * t) % 1) - 1
def bass(f, L, kind="sine"):
    t = T(L)
    w = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) if kind == "sine" else lp(saw(f, t), 900)
    return w * np.exp(-t * 3) * np.minimum(1, t * 200) * np.minimum(1, (L - t) * 40)
def pad(freqs, L):
    t = T(L); w = sum(lp(saw(f, t) + saw(f * 1.005, t), 1600) for f in freqs) / len(freqs)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (L - t) / 0.4); return w * env
def kick(L=0.35):
    t = T(L); f = 50 + 110 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def snare(L=0.22):
    t = T(L); return (0.6 * hp(rng.standard_normal(len(t)), 1500) + 0.4 * np.sin(2 * np.pi * 190 * t)) * np.exp(-t * 18)
def clap(L=0.25):
    t = T(L); n = bp(rng.standard_normal(len(t)), 900, 3000); env = np.exp(-t * 20) + 0.6 * np.exp(-((t - 0.012) % 0.012) * 300) * (t < 0.036)
    return n * env
def hat(L=0.06, open_=False):
    t = T(0.25 if open_ else L); return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * (14 if open_ else 70))
def taiko(L=0.6):
    t = T(L); f = 70 + 60 * np.exp(-t * 18); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * lp(rng.standard_normal(len(t)), 400) * np.exp(-t * 25)) * np.exp(-t * 5)
def shamisen(f, L):
    t = T(L); w = saw(f, t) * 0.5 + np.sin(2 * np.pi * f * t); w = bp(w, 200, 4000)
    return w * np.exp(-t * 9) * np.minimum(1, t * 900)
def chord_tones(root, minor=False): return [mf(root), mf(root + (3 if minor else 4)), mf(root + 7)]

def music(style):
    out = np.zeros(N)
    if style in ("upbeat", "school", "island"):
        bpm = {"upbeat": 122, "school": 116, "island": 100}[style]; beat = 60 / bpm
        prog = [(62, False), (59, True), (55, False), (57, False)] if style != "island" else [(60, False), (57, True), (53, False), (55, False)]
        scale = [0, 2, 4, 7, 9, 12, 14, 16]
        mel = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 5, 7, 5, 4, 3, 4, 4, 2, 0, 1, 2, 4, 2, 5, 7, 5, 4, 2, 1, 0, 0]
        inst = {"upbeat": pluck, "school": bell, "island": marimba}[style]
        bar = 4 * beat; nb = int(DUR / bar) + 1
        for b in range(nb):
            t0 = b * bar; root, mi = prog[b % 4]
            add(out, t0, pad(chord_tones(root, mi), bar), 0.05)
            for k in range(8):
                ts = t0 + k * beat / 2
                if k % 2 == 0: add(out, ts, bass(mf(root - 24 + (7 if k == 4 else 0)), beat * 0.9), 0.32)
                add(out, ts, hat(), 0.05 if k % 2 else 0.03)
            if style != "island":
                for k in range(4): add(out, t0 + k * beat, kick(), 0.42 if k % 2 == 0 else 0.0)
                for k in (1, 3): add(out, t0 + k * beat, clap(), 0.16)
            else:
                for k in (0, 2.5): add(out, t0 + k * beat, kick(), 0.3)
                for k in (1, 3): add(out, t0 + k * beat, snare(0.12), 0.06)
            # mélodie (pas dans les 2 premières mesures pour laisser respirer l'accroche)
            if b >= 1:
                for k in range(8):
                    idx = mel[(b * 8 + k) % 32]
                    if (b * 8 + k) % 7 == 6: continue
                    add(out, t0 + k * beat / 2, inst(mf(root + 12 + scale[idx % 8] - (0 if idx < 8 else 0)), beat * 1.2), 0.11 if style != "school" else 0.07)
    elif style == "disco":
        bpm = 124; beat = 60 / bpm; bar = 4 * beat; nb = int(DUR / bar) + 1
        prog = [(57, True), (53, False), (60, False), (55, False)]
        for b in range(nb):
            t0 = b * bar; root, mi = prog[b % 4]
            add(out, t0, pad(chord_tones(root, mi) + [mf(root + 12)], bar), 0.06)
            for k in range(4):
                add(out, t0 + k * beat, kick(), 0.5); add(out, t0 + (k + 0.5) * beat, hat(open_=True), 0.05)
                for e in (0, 0.5): add(out, t0 + (k + e) * beat, bass(mf(root - 24 + (12 if e else 0)), beat * 0.45, "saw"), 0.22)
            for k in (1, 3): add(out, t0 + k * beat, clap(), 0.2)
            if b >= 1:
                for k in range(8):
                    if k in (3, 7): continue
                    add(out, t0 + k * beat / 2, pluck(mf(root + 24 + [0, 3 if mi else 4, 7, 12][k % 4]), beat * 0.6, 1.6), 0.07)
    elif style == "ninja":
        bpm = 128; beat = 60 / bpm; bar = 4 * beat; nb = int(DUR / bar) + 1
        insen = [0, 1, 5, 7, 10, 12, 13, 17]  # gamme in-sen (mi)
        root = 52
        phr = [0, 2, 3, 4, 3, 2, 1, 0, 3, 4, 5, 7, 5, 4, 3, 2]
        for b in range(nb):
            t0 = b * bar
            add(out, t0, pad([mf(root - 12), mf(root - 5)], bar), 0.05)
            pat = [0, 1.5, 2, 3, 3.5] if b % 2 == 0 else [0, 0.75, 1.5, 2, 3, 3.25, 3.5, 3.75]
            for k in pat: add(out, t0 + k * beat, taiko(), 0.42 if k == int(k) else 0.25)
            for k in range(8): add(out, t0 + k * beat / 2, hat(0.03), 0.025)
            add(out, t0, bass(mf(root - 24), bar * 0.9), 0.2)
            if b >= 1:
                for k in range(8):
                    if (b + k) % 5 == 4: continue
                    add(out, t0 + k * beat / 2, shamisen(mf(root + 12 + insen[phr[(b * 8 + k) % 16]]), beat), 0.12)
    elif style == "silence": return out
    elif style == "douce":  # piano lent et nappe claire pour les retrouvailles et les épilogues (neige4)
        beat = 60 / 66; bar = 4 * beat; nb = int(DUR / bar) + 1; prog = [(60, False), (55, False), (57, True), (53, False)]; mel = [16, 14, 12, 7, 9, 12, 14, 12, 16, 19, 16, 14, 12, 9, 7, 12]
        for b in range(nb):
            t0 = b * bar; root, mi = prog[b % 4]; third = 3 if mi else 4
            add(out, t0, pad([mf(root - 12), mf(root), mf(root + third), mf(root + 7)], bar * 1.08), 0.07); add(out, t0, bass(mf(root - 24), bar), 0.15)
            for k in range(8): add(out, t0 + k * beat / 2, pluck(mf(root + [0, 7, 12, 12 + third, 19, 12 + third, 12, 7][k]), 1.6, 0.4), 0.07)
            for k in range(4): add(out, t0 + k * beat, bell(mf(60 + mel[(b * 4 + k) % 16] + 12), 2.2), 0.055)
    elif style in ("suspense", "action"):
        # suspense : nappe grave mineure, pulsation lente type battement, cloches lointaines ; action : même base, plus rapide avec taiko
        bpm = 70 if style == "suspense" else 132; beat = 60 / bpm; bar = 4 * beat; nb = int(DUR / bar) + 1
        prog = [(45, True), (41, False), (43, False), (40, True)]
        for b in range(nb):
            t0 = b * bar; root, mi = prog[b % 4]
            add(out, t0, pad([mf(root - 12), mf(root), mf(root + (3 if mi else 4)), mf(root + 7)], bar * 1.05), 0.09)
            add(out, t0, bass(mf(root - 24), bar * 0.95), 0.18)
            if style == "suspense":
                for k in range(4):
                    add(out, t0 + k * beat, kick(0.3), 0.32); add(out, t0 + (k + 0.28) * beat, kick(0.25), 0.18)
                if b % 2 == 1: add(out, t0 + 2.5 * beat, bell(mf(root + 31), 3.0), 0.05)
            else:
                for k in [0, 0.75, 1.5, 2, 2.5, 3, 3.5]: add(out, t0 + k * beat, taiko(0.4), 0.3 if k == int(k) else 0.18)
                for k in range(8): add(out, t0 + k * beat / 2, hat(0.04), 0.04)
                for k in range(8): add(out, t0 + k * beat / 2, bass(mf(root - 12 + (7 if k % 4 == 3 else 0)), beat * 0.4, "saw"), 0.1)
    out = np.tanh(out * 1.2)
    f = int(1.2 * SR); out[-f:] *= np.linspace(1, 0, f); out[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR))
    return out / (np.abs(out).max() + 1e-9) * 0.85

# ---------------- SFX ----------------
def s_whoosh():
    t = T(0.45); n = rng.standard_normal(len(t)); env = np.sin(np.pi * t / 0.45) ** 2
    out = np.zeros_like(n)
    for i, f in enumerate(np.linspace(500, 3500, 9)):
        seg = slice(int(i * len(t) / 9), int((i + 1) * len(t) / 9)); out[seg] = bp(n, f * 0.7, f * 1.3)[seg]
    return lp(out, 6000) * env * 1.5
def s_pop():
    t = T(0.12); f = 900 * np.exp(-t * 25) + 300; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35)
def s_ding(): return bell(mf(88), 1.6) * 0.6 + bell(mf(95), 1.6) * 0.3
def s_fail():
    out = np.zeros(int(1.6 * SR))
    for i, m in enumerate([58, 57, 56]):
        t = T(0.38); add(out, i * 0.38, lp(saw(mf(m) * (1 + 0.01 * np.sin(2 * np.pi * 6 * t)), t), 1400) * np.minimum(1, t * 30) * np.exp(-t * 2), 0.5)
    t = T(0.7); add(out, 1.14, lp(saw(mf(55) * (1 + 0.025 * np.sin(2 * np.pi * 7 * t)), t), 1400) * np.minimum(1, t * 30) * np.exp(-t * 2.5), 0.5)
    return out
def s_poof():
    t = T(0.6); return lp(rng.standard_normal(len(t)), 1200) * np.exp(-t * 7) * np.minimum(1, t * 200) * 1.4
def s_meow():
    t = T(0.55); f = 520 + 380 * np.sin(np.pi * np.minimum(t / 0.5, 1)) ** 0.7 - 150 * (t > 0.35) * (t - 0.35) / 0.2
    ph = 2 * np.pi * np.cumsum(f) / SR; w = sum(np.sin(k * ph) / k for k in range(1, 6))
    w = bp(w, 500, 3500); return w * np.sin(np.pi * t / 0.55) ** 0.6 * 0.9
def s_boing():
    t = T(0.6); f = 180 + 120 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 5) + 200 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4)
def s_slurp():
    t = T(0.9); n = rng.standard_normal(len(t)); f = 600 + 1800 * t
    out = np.zeros_like(n)
    for i in range(12):
        seg = slice(int(i * len(t) / 12), int((i + 1) * len(t) / 12)); fc = f[seg.start]; out[seg] = bp(n, fc * 0.6, fc * 1.4)[seg]
    return out * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * t / 0.9) * 1.8
def s_cheer():
    L = 2.2; t = T(L); out = np.zeros(len(t))
    for v in range(14):
        f0 = rng.uniform(220, 520); tt = t; f = f0 * (1 + 0.25 * np.sin(2 * np.pi * rng.uniform(1, 3) * tt + v))
        ph = 2 * np.pi * np.cumsum(f) / SR; out += bp(sum(np.sin(k * ph) / k for k in range(1, 5)), 300, 3000) * rng.uniform(0.3, 1)
    out += 0.6 * bp(rng.standard_normal(len(t)), 800, 5000)
    for _ in range(60):  # applaudissements
        add(out, rng.uniform(0, L - 0.1), clap(0.05), rng.uniform(0.3, 0.8))
    env = np.minimum(1, t / 0.2) * np.minimum(1, (L - t) / 0.8); return out * env * 0.25
def s_sparkle():
    out = np.zeros(int(1.2 * SR))
    for i in range(9): add(out, i * 0.07, bell(mf(84 + [0, 4, 7, 12, 16, 19, 24, 19, 24][i]), 0.5), 0.25)
    return out
def s_drum(): return taiko(0.9) * 1.2
def s_swish():
    t = T(0.25); n = hp(rng.standard_normal(len(t)), 2500); return n * np.sin(np.pi * t / 0.25) ** 3
def s_punch():
    t = T(0.3); return (kick(0.3) * 1.2 + 0.5 * lp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 30))
def s_splash():
    t = T(1.0); return lp(hp(rng.standard_normal(len(t)), 400), 5000) * np.exp(-t * 4) * np.minimum(1, t * 100)
def s_gasp():
    t = T(0.5); out = np.zeros(len(t))
    for v in range(8): out += bp(rng.standard_normal(len(t)), 900 + v * 120, 2600 + v * 150)
    return out * np.sin(np.pi * np.minimum(t / 0.35, 1)) * np.exp(-t * 2) * 0.25
def s_tick():
    out = np.zeros(int(1.0 * SR))
    for i in range(4): add(out, i * 0.25, hp(rng.standard_normal(int(0.02 * SR)), 3000) * np.exp(-np.arange(int(0.02 * SR)) / SR * 200), 0.6)
    return out
def s_bell_shrine():
    return bell(mf(64), 3.0) * 0.8
def s_sneeze():
    t = T(0.8); a = bp(rng.standard_normal(len(t)), 600, 2400) * np.minimum(1, t / 0.4) * (t < 0.45)
    b = bp(rng.standard_normal(len(t)), 1500, 6000) * np.exp(-(t - 0.45) * 12) * (t >= 0.45) * 2.2
    return (a * 0.4 + b)
def s_crash():
    t = T(1.0); return (lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 6) + kick(1.0) * 0.8) * 1.2
def s_scratch():
    t = T(0.35); f = 900 * (1 - t / 0.35) + 150; return bp(saw(f, t) + 0.5 * rng.standard_normal(len(t)), 300, 4000) * 0.6
def s_rise():
    t = T(1.2); n = rng.standard_normal(len(t)); out = np.zeros_like(n)
    for i, f in enumerate(np.geomspace(300, 6000, 12)):
        seg = slice(int(i * len(t) / 12), int((i + 1) * len(t) / 12)); out[seg] = bp(n, f * 0.8, f * 1.25)[seg]
    return out * (t / 1.2) ** 2 * 0.9
def s_wave():
    t = T(2.5); return lp(rng.standard_normal(len(t)), 900) * np.sin(np.pi * t / 2.5) ** 2 * 0.6
def s_horn():
    t = T(1.0); return lp(saw(mf(45), t) + saw(mf(52), t), 700) * np.minimum(1, t * 10) * np.minimum(1, (1 - t) * 6) * 0.4

def s_heartbeat():
    t = T(1.0); b = lambda t0: np.sin(2 * np.pi * 55 * (t - t0)) * np.exp(-np.maximum(0, t - t0) * 18) * (t >= t0)
    return lp(b(0) + 0.8 * b(0.28), 200) * 1.4
def s_thunder():
    t = T(2.5); n = np.random.default_rng(3).standard_normal(len(t))
    return lp(n, 400) * np.exp(-t * 1.6) * np.minimum(1, t * 30) * 2.5
def s_boom():
    t = T(2.0); return (np.sin(2 * np.pi * 40 * t) + 0.5 * lp(np.random.default_rng(5).standard_normal(len(t)), 150)) * np.exp(-t * 2.2) * 1.2
def s_creak():
    t = T(1.2); f = 180 + 60 * np.sin(t * 9); return bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 300, 2500) * np.minimum(1, t * 8) * np.minimum(1, (1.2 - t) * 4) * 0.3
def s_door():
    t = T(0.8); n = np.random.default_rng(7).standard_normal(len(t)); return (lp(n, 900) * np.exp(-t * 7) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 12)) * 0.9
def s_wind():  # rafale de blizzard qui monte et retombe (neige1)
    t = T(3.0); n = np.random.default_rng(21).standard_normal(len(t)); env = np.sin(np.pi * t / 3.0) ** 1.5
    return (lp(n, 500) * 0.8 + hp(lp(n, 2500), 900) * 0.25) * env * (0.8 + 0.2 * np.sin(t * 5)) * 1.3
def s_crackle():  # feu de bois qui crépite (neige1)
    t = T(2.0); r = np.random.default_rng(23); out = lp(r.standard_normal(len(t)), 300) * 0.12
    for t0 in r.uniform(0, 1.9, 22): out += hp(r.standard_normal(len(t)), 2500) * np.exp(-np.maximum(0, t - t0) * 120) * (t >= t0) * r.uniform(0.3, 0.9)
    return out * 0.9
def s_berceuse():  # berceuse de Fuyu, mélodie originale à la boîte à musique (neige4)
    out = np.zeros(int(SR * 6.2))
    for m, t0 in [(76, 0), (79, .55), (81, 1.1), (79, 1.65), (76, 2.2), (74, 2.75), (72, 3.3), (74, 4.0), (76, 4.5), (72, 5.0)]: add(out, t0, bell(mf(m), 1.6) * 0.5 + pluck(mf(m - 12), 1.6, 0.3) * 0.3)
    return out
def s_ice():  # glace qui se fend (neige4)
    t = T(0.9); r = np.random.default_rng(31); out = np.zeros(len(t))
    for t0 in np.sort(r.uniform(0, 0.55, 16)): f = r.uniform(1800, 5200); out += np.sin(2 * np.pi * f * (t - t0)) * np.exp(-np.maximum(0, t - t0) * 45) * (t >= t0) * r.uniform(0.3, 1)
    return out * 0.6 + hp(r.standard_normal(len(t)), 3500) * np.exp(-t * 14) * 0.5
def s_crunch():  # deux pas dans la neige (neige4)
    t = T(0.9); r = np.random.default_rng(33); n = bp(r.standard_normal(len(t)), 500, 3800); e = sum(np.exp(-np.maximum(0, t - a) * 16) * (t >= a) for a in (0, 0.45))
    return n * e * (0.5 + 0.5 * np.abs(np.sin(t * 160)))
def s_static():
    t = T(1.0); return hp(np.random.default_rng(9).standard_normal(len(t)), 2000) * 0.25 * (0.6 + 0.4 * np.sign(np.sin(t * 40)))
def s_bell_far(): return bell(mf(70), 3.0) * 0.5 + bell(mf(77), 3.0) * 0.25

def s_knock():  # trois coups secs à une porte en bois (hotel1)
    t = T(1.3); k = lambda t0: (np.sin(2 * np.pi * 120 * (t - t0)) + 0.6 * lp(np.random.default_rng(17).standard_normal(len(t)), 1200)) * np.exp(-np.maximum(0, t - t0) * 40) * (t >= t0)
    return (k(0) + k(0.42) + k(0.84)) * 1.1
def s_step():
    t = T(0.35); return lp(np.random.default_rng(11).standard_normal(len(t)), 400) * np.exp(-t * 18) * 1.4
def s_click():
    t = T(0.12); return (hp(np.random.default_rng(13).standard_normal(len(t)), 3000) * np.exp(-t * 80) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 60)) * 0.8
def s_chime():  # sonnerie d'école japonaise (mélodie type Westminster, 4 notes x2) — ecolenuit1
    out = np.zeros(int(SR * 4.6)); notes = [64, 60, 62, 55, 55, 62, 64, 60]
    for i, n in enumerate(notes):
        b = bell(mf(n + 12), 1.2) * 0.45; s0 = int(SR * i * 0.55); out[s0:s0 + len(b)] += b[:len(out) - s0]
    return out
def s_whistle():  # coup de sifflet de surveillant — ecolenuit1
    t = T(0.9); f = 2900 + 120 * np.sin(2 * np.pi * 38 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t * 30) * np.minimum(1, (0.9 - t) * 8) * 0.35
def s_squeak():  # crissement de baskets sur le lino — ecolenuit1
    t = T(0.25); f = 1400 + 900 * t / 0.25
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10) * 0.4
def s_piano():  # piano qui joue seul au loin (arpège mineur) — ecolenuit1
    out = np.zeros(int(SR * 3.2))
    for i, n in enumerate([57, 60, 64, 69, 64, 60]):
        b = pluck(mf(n), 1.4) * 0.35; s0 = int(SR * i * 0.38); out[s0:s0 + len(b)] += b[:len(out) - s0]
    return lp(out, 2500)
def s_engine():
    t = T(2.5); f = 38 + 14 * np.minimum(1, t / 1.5); return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 300) * np.minimum(1, t * 4) * np.minimum(1, (2.5 - t) * 2) * 0.5

SFX = {k[2:]: v for k, v in globals().items() if k.startswith("s_")}
SFXV = {"whoosh": 0.35, "pop": 0.45, "ding": 0.35, "fail": 0.5, "poof": 0.5, "meow": 0.4, "boing": 0.45, "slurp": 0.55, "cheer": 0.6,
        "sparkle": 0.4, "drum": 0.55, "swish": 0.45, "punch": 0.6, "splash": 0.5, "gasp": 0.6, "tick": 0.35, "bell_shrine": 0.4,
        "sneeze": 0.6, "crash": 0.55, "scratch": 0.5, "rise": 0.4, "wave": 0.35, "horn": 0.4,
        "heartbeat": 0.7, "thunder": 0.6, "boom": 0.6, "creak": 0.35, "door": 0.5, "static": 0.3, "bell_far": 0.35, "step": 0.5, "click": 0.5, "engine": 0.45, "knock": 0.8, "berceuse": 0.55, "ice": 0.55, "crunch": 0.35}
cache = {}
sfx = np.zeros(N)
for i, (sc, t) in enumerate(zip(story["scenes"], tm)):
    if i > 0 and not sc.get("nowhoosh"): add(sfx, t["start"] - 0.12, cache.setdefault("whoosh", SFX["whoosh"]()), SFXV["whoosh"])
    if sc.get("overlay"): add(sfx, t["start"] + 0.08, cache.setdefault("pop", SFX["pop"]()), SFXV["pop"])
    for name, at in sc.get("sfx", []):
        when = t["start"] + (at if at > 1.5 else at * t["dur"])
        sig = SFX[name]() if name in ("meow", "cheer", "gasp") else cache.setdefault(name, SFX[name]())
        add(sfx, when, sig, SFXV.get(name, 0.4))
sfx = np.clip(sfx, -1, 1)
sf.write(f"{B}/sfx.wav", sfx.astype(np.float32), SR)
# "music" dans une scène : change de style à partir de cette scène (fondu 0,5 s) ; "silence" = vrai silence
seg, cur = [], story.get("music", "upbeat")
for sc, t in zip(story["scenes"], tm):
    if sc.get("music", cur) != cur or not seg: cur = sc.get("music", cur); seg.append([cur, t["start"]])
mus = np.zeros(N); tt = np.arange(N) / SR; styles = {}
for i, (st, a) in enumerate(seg):
    b = seg[i + 1][1] if i + 1 < len(seg) else DUR + 9; fi = 0.5
    env = np.clip((tt - a) / fi + (1 if i == 0 else 0), 0, 1) * np.clip((b - tt) / fi, 0, 1)
    if st not in styles: styles[st] = music(st)
    mus += styles[st] * env
sf.write(f"{B}/music.wav", mus.astype(np.float32), SR)
print("audio ok", round(DUR, 1), "s")
