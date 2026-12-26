# Son de « namahage » (histoire, Oga le 31 décembre) : voix OmniVoice + musique ninja (taiko, shamisen) + ambiances et bruitages calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "namahage"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.3
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say

# ---------- ambiances
def vent(d, g=.16):  # vent d'hiver
    n = int(d * SR); x = rng.standard_normal(n); t = T(d); y = np.zeros(n); zi = None
    for i in range(0, n, 512):
        fc = 420 + 260 * np.sin(2 * np.pi * .23 * t[i]) + 120 * np.sin(2 * np.pi * .61 * t[i]); b, a = signal.butter(2, [fc * .7 / (SR / 2), fc * 1.35 / (SR / 2)], "band")
        if zi is None: zi = signal.lfilter_zi(b, a) * 0
        y[i:i + 512], zi = signal.lfilter(b, a, x[i:i + 512], zi=zi)
    return y * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .2) * g
def feu(d, g=.3):  # crépitement du foyer
    n = int(d * SR); b, a = signal.butter(2, 300 / (SR / 2)); y = signal.lfilter(b, a, rng.standard_normal(n)) * .16
    for _ in range(int(d * 9)):
        p = int(rng.random() * (n - 900)); k = 200 + int(rng.random() * 600); y[p:p + k] += rng.standard_normal(k) * np.exp(-np.arange(k) / (k * .18)) * (.2 + .6 * rng.random())
    t = T(d); return y[:len(t)] * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .15) * g
def porte(g=.9):  # coup de poing sur une porte en bois
    t = T(.32); return (np.sin(2 * np.pi * np.cumsum(92 + 70 * np.exp(-t * 40)) / SR) * np.exp(-t * 17) + .5 * np.sin(2 * np.pi * 214 * t) * np.exp(-t * 32) + .3 * rng.standard_normal(len(t)) * np.exp(-t * 90)) * g
def coulisse(d=.3, g=.5): return np.concatenate([roulis(d, g), porte(.35)])  # porte coulissante
def grogne(d=.8, g=.3):  # grondement du masque
    t = T(d); f = 78 + 16 * np.sin(2 * np.pi * 3 * t) ; y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (.6 + .4 * np.sin(2 * np.pi * 27 * t)); b, a = signal.butter(2, [110 / (SR / 2), 900 / (SR / 2)], "band"); return signal.lfilter(b, a, y) * np.sin(np.pi * np.minimum(1, t / d)) ** .6 * g
def neige_pas(g=.4): t = T(.13); b, a = signal.butter(2, [900 / (SR / 2), 4200 / (SR / 2)], "band"); return signal.lfilter(b, a, rng.standard_normal(len(t))) * np.sin(np.pi * t / .13) ** 1.5 * g
def verse(d=.8, g=.4):
    y = np.zeros(int((d + .15) * SR))
    for i in range(int(d * 26)): z = bop(520 + 700 * i / (d * 26) + 160 * rng.random(), .06, 1.8, g * .5); p = int(i / 26 * SR); y[p:p + len(z)] += z
    return y
def lame(g=.4): t = T(.9); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * dc) * a for f, dc, a in [(2350, 4, .5), (3710, 6, .35), (5230, 8, .2)]) * np.minimum(1, t / .02) * g
def sanglot(g=.3): t = T(.5); f = 620 + 190 * np.sin(2 * np.pi * 5 * t) - 160 * t; b, a = signal.butter(2, [500 / (SR / 2), 2400 / (SR / 2)], "band"); return signal.lfilter(b, a, signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .5) * g
def craie(d=.25, g=.2): t = T(d); b, a = signal.butter(2, [2500 / (SR / 2), 7500 / (SR / 2)], "band"); return signal.lfilter(b, a, rng.standard_normal(len(t))) * abs(np.sin(2 * np.pi * 9 * t)) * g

e = {k: say(v) for k, v in dict(par="mamie", arr="Ça arrive", moi="Moi, je", deh="Dehors", ded="Dedans", sou="Soudain", bam="bam", gea="Deux géants", msq="Masques", main="Et dans leur", cout="énorme couteau", vite="Vite", pla="placard", ple="Il y a des", tro="Il me trouve", alo="Alors", bet="Toutes mes", yuk="Yuki", joue="Tu joues", h3="trois heures", mais="Mais comment", papi="Et papi", sert="lui sert", fait="En fait", dieu="Ce sont des", nom="Leur nom", arra="arracher", cel="Celles", sous="Et sous", vois="Un voisin", voi="Voilà", pro="Je promets", rep="Et ils repartent", pai="La paille", porte="porte bonheur", exi="Il existe", cou="Avec des cours", heu="soixante minutes", toi="Et toi", com="en commentaire", abo="Abonne-toi").items()}
# ambiance de chaque lieu
s.bruit(0, vent(e["moi"], .5)); s.bruit(e["moi"], feu(e["deh"] - e["moi"])); s.bruit(e["deh"], vent(e["ded"] - e["deh"], .7)); s.bruit(e["ded"], feu(e["gea"] - e["ded"], .4)); s.bruit(e["gea"], vent(e["vite"] - e["gea"], .45))
s.bruit(e["alo"], feu(e["yuk"] - e["alo"], .2)); s.bruit(e["mais"], feu(e["fait"] - e["mais"], .25)); s.bruit(e["fait"], vent(e["nom"] - e["fait"], .3)); s.bruit(e["nom"], feu(e["sous"] - e["nom"], .3)); s.bruit(e["sous"], vent(e["pro"] - e["sous"], .4)); s.bruit(e["rep"], vent(e["pai"] - e["rep"], .5)); s.bruit(e["pai"], feu(say("Et le plus") - e["pai"], .22)); s.bruit(e["toi"], vent(duree - e["toi"], .25))
# bruitages
for c in (.16, .56, .96): s.bruit(c - .01, porte(1.0))
s.bruit(e["par"] - .02, coulisse()); s.bruit(e["par"] + .35, etincelles(.5, .15))
for k in range(7): s.bruit(e["arr"] + .1 + k * .42, neige_pas(.55))
s.bruit(e["arr"] + .1, gong(.32)); s.bruit(e["moi"], pop(900, .4)); s.bruit(e["ded"] + .3, croc(.25))
s.bruit(e["bam"] - .01, porte(1.4)); s.bruit(e["bam"], choc(1.0, .5)); s.bruit(e["bam"] + .34, porte(1.1)); s.bruit(e["bam"] + .5, cles(.16))
s.bruit(e["gea"] + .1, claque()); s.bruit(e["gea"] + .3, grogne(1.0, .4)); s.bruit(e["msq"] - .1, souffle(.3, 400, 2200, .4)); s.bruit(e["cout"] + .25, lame(.5))
for k in range(5): s.bruit(e["vite"] + .06 + k * .13, pas(.45))
s.bruit(e["pla"] + .36, claque()); s.bruit(e["ple"] - .06, sanglot(.22)); s.bruit(e["tro"] - .22, sanglot(.3))
s.bruit(e["tro"] + .52, coulisse(.14, .6)); s.bruit(e["tro"] + .62, choc(.9, .4)); s.bruit(e["alo"] + .1, souffle(.25, 1500, 5200, .3))
for k in (0, .35, .95): s.bruit(e["bet"] + k, craie()); s.bruit(e["bet"] + k + .1, tic(.4))
s.bruit(e["yuk"] - .06, choc(.6, .3)); s.bruit(e["joue"] + .1, bop(700, .07, 1.6, .3)); s.bruit(e["joue"] + .35, bop(930, .07, 1.6, .3)); s.bruit(e["joue"] + .6, bop(1250, .07, 1.6, .3))
for k in range(5): s.bruit(e["h3"] + .55 + k * .1, cloche(2100, .1, .16))
s.bruit(e["mais"] + .1, goutte(.4)); s.bruit(e["papi"] + 1.0, wah(((311, .16), (262, .4)), .22)); s.bruit(e["sert"] + .1, verse(.8, .42))
s.coupe_musique(e["fait"] - .12, e["dieu"] - .05); s.bruit(e["fait"] - .05, gong(.6)); s.bruit(e["dieu"], etincelles(1.0, .2)); s.bruit(e["dieu"] + .7, cloche(784, 1.2, .25))
s.bruit(e["arra"] + .18, pop(520, .9)); s.bruit(e["arra"] + .3, souffle(.3, 900, 3200, .35))
s.coupe_musique(e["vois"] - .4, e["vois"] + .05); s.bruit(e["vois"] - .02, pop(700, .7)); s.bruit(e["vois"] + .12, sifflet(((1568, .12), (1976, .2)), .16)); s.bruit(e["voi"] + .4, tic(.6))
s.bruit(e["pro"] + .3, cloche(1046, .6, .2))
for k in range(6): s.bruit(e["rep"] + .1 + k * .36, neige_pas(.55))
s.bruit(e["pai"] + .4, croc(.2)); s.bruit(e["porte"], etincelles(.9, .24)); s.bruit(e["exi"] + .1, tampon())
for k in range(5): s.bruit(e["cou"] + .1 + k * .24, craie(.16, .22))
for k in range(5): s.bruit(e["heu"] + .1 + k * .4, tic(.5))
s.bruit(e["toi"] - .02, choc(.7, .35)); s.bruit(e["com"], pop(1000, .5)); s.bruit(e["abo"] + .05, etincelles(.9, .22)); s.bruit(e["abo"] + .9, porte(.8)); s.bruit(e["abo"] + 1.2, porte(.9))
s.mixe(mus_db=-12)
