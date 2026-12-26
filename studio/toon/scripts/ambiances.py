"""Ambiances et bruitages en plus de sons.py (NipponFlash) : from ambiances import *  (importe aussi sons.py)."""
from sons import *
def _bande(x, lo, hi): b, a = signal.butter(2, [lo / (SR / 2), hi / (SR / 2)], "band"); return signal.lfilter(b, a, x)
def _bords(y, a=.12, r=.18): t = np.arange(len(y)) / SR; d = len(y) / SR; return y * np.minimum(1, t / a) * np.minimum(1, (d - t) / r)
def vent(d, g=.16):  # vent d'hiver
    n = int(d * SR); x = rng.standard_normal(n); t = np.arange(n) / SR; y = np.zeros(n); zi = None
    for i in range(0, n, 512):
        fc = 420 + 260 * np.sin(2 * np.pi * .23 * t[i]) + 120 * np.sin(2 * np.pi * .61 * t[i]); b, a = signal.butter(2, [fc * .7 / (SR / 2), fc * 1.35 / (SR / 2)], "band")
        if zi is None: zi = signal.lfilter_zi(b, a) * 0
        y[i:i + 512], zi = signal.lfilter(b, a, x[i:i + 512], zi=zi)
    return _bords(y) * g
def feu(d, g=.3):  # crépitement d'un foyer
    n = int(d * SR); b, a = signal.butter(2, 300 / (SR / 2)); y = signal.lfilter(b, a, rng.standard_normal(n)) * .16
    for _ in range(int(d * 9)): p = int(rng.random() * max(1, n - 900)); k = min(200 + int(rng.random() * 600), n - p); y[p:p + k] += rng.standard_normal(k) * np.exp(-np.arange(k) / (k * .18)) * (.2 + .6 * rng.random())
    return _bords(y) * g
def murmure(d, g=.1):  # voix lointaines (quai, bureau, magasin)
    n = int(d * SR); y = np.zeros(n); t = np.arange(n) / SR
    for _ in range(7): f = 110 + rng.random() * 170; y += _bande(signal.sawtooth(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * (.6 + rng.random()) * t)), 350 + rng.random() * 300, 1100 + rng.random() * 800) * np.clip(np.sin(2 * np.pi * (1.6 + 2.2 * rng.random()) * t + rng.random() * 6), 0, 1)
    return _bords(y) * g * .3
def oiseaux(d, g=.12):
    y = np.zeros(int((d + .3) * SR))
    for _ in range(int(d * 1.6)):
        p = int(rng.random() * d * SR); f = 2600 + rng.random() * 1500
        for j in range(2 + int(rng.random() * 3)): z = bop(f, .07, 1.25, g); q = p + int(j * .1 * SR); y[q:q + len(z)] += z[:max(0, len(y) - q)]
    return y[:int(d * SR)]
def ronron(d, f=60, g=.12): t = np.arange(int(d * SR)) / SR; return _bords(np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .2 * np.sin(8 * np.pi * f * t)) * g  # frigo, néon
def train(d=1.6, g=.5):  # train qui file
    n = int(d * SR); t = np.arange(n) / SR; y = _bande(rng.standard_normal(n), 120, 1500) * (.6 + .4 * np.sin(2 * np.pi * 9 * t)); m = np.sin(2 * np.pi * np.cumsum(180 + 260 * t / d) / SR) * .25; p = 0
    while p < d - .08: k = int(p * SR); y[k:k + 1800] += rng.standard_normal(min(1800, n - k)) * np.exp(-np.arange(min(1800, n - k)) / 300) * .9; p += .3 - .1 * p / d
    return _bords(y + m, .05, .5) * g
def melodie_gare(g=.2):  # petit carillon de départ
    y = np.zeros(int(1.5 * SR))
    for i, n in enumerate((76, 79, 84, 79, 88)): z = cloche(440 * 2 ** ((n - 69) / 12), .6, g); p = int(i * .15 * SR); y[p:p + len(z)] += z[:len(y) - p]
    return y
def porte(g=.9): t = T(.32); return (np.sin(2 * np.pi * np.cumsum(92 + 70 * np.exp(-t * 40)) / SR) * np.exp(-t * 17) + .5 * np.sin(2 * np.pi * 214 * t) * np.exp(-t * 32) + .3 * rng.standard_normal(len(t)) * np.exp(-t * 90)) * g
def coulisse(d=.3, g=.5): return np.concatenate([roulis(d, g), porte(.35)])
def neige_pas(g=.4): t = T(.13); return _bande(rng.standard_normal(len(t)), 900, 4200) * np.sin(np.pi * t / .13) ** 1.5 * g
def tissu(g=.5): return souffle(.32, 300, 1500, g)  # vêtements : on s'incline
def gargouille(g=.5): t = T(.8); f = 95 + 45 * np.sin(2 * np.pi * 3.1 * t) + 30 * np.sin(2 * np.pi * 7.3 * t); return _bande(signal.sawtooth(2 * np.pi * np.cumsum(f) / SR), 90, 620) * np.sin(np.pi * t / .8) ** .5 * g
def appareil(g=.35): y = np.zeros(int(.35 * SR)); a = tic(g); y[:len(a)] += a; z = souffle(.2, 3000, 8000, g * .5); y[int(.05 * SR):int(.05 * SR) + len(z)] += z; return y  # flash photo
def caisse(g=.3): return np.concatenate([tic(g), cloche(2093, .5, g)])
def sanglot(g=.3): t = T(.5); f = 620 + 190 * np.sin(2 * np.pi * 5 * t) - 160 * t; return _bande(signal.sawtooth(2 * np.pi * np.cumsum(f) / SR), 500, 2400) * np.sin(np.pi * t / .5) * g
