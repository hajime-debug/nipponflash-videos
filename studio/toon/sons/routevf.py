# Son de « routevf » (vrai ou faux, la route au Japon) : voix OmniVoice + musique disco + ambiances, bruitages calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from ambiances import *
from ambiances import _bande
N = "routevf"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.3
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say
e = {k: say(*(v if isinstance(v, tuple) else (v,))) for k, v in dict(vert="vert", bleu="est bleu", q1="Vrai ou", v1="Vrai ! Enfin", pres="presque", mot="Autrefois", bv="bleu et", dit="Alors, tout", fb="feu bleu", an73="Et en", plus="le plus", n2="Deuxième", vend="Le vendeur", gar="tu vas", sans="Sans place", q2=("Vrai ou", 2), v2="Vrai, presque", cert="Il faut", pol="Un policier", sal="Dans mon", pas="compte pas", pil="Pourtant", chat="le chat", n3="Troisième", joli="faire joli", q3=("Vrai ou", 3), fx="Faux ! Elle", att="attention", un="Elle est", front="Moi, je", coupe="Et si", am="tu paies", fait="fait, la", pluie="Il pleut", fla="Une grande", pie="Et un piéton", ecl="Éclabousser", six="Six mille", boue="Et sous", qui="c'était qui", lep="Le policier !", toi="Et toi", com="en commentaire", abo="Abonne-toi").items()}
A = lambda a, b, f, *g: s.bruit(e[a], f(e[b] - e[a], *g))
def moteur(d, f=62, g=.12): t = T(d); return _bande(signal.sawtooth(2 * np.pi * np.cumsum(f * (1 + .06 * np.sin(2 * np.pi * 1.7 * t))) / SR), 60, 700) * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .15) * g
def klaxon(d=.3, g=.3): t = T(d); return sum(signal.square(2 * np.pi * f * t) for f in (415, 523)) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .04) * g * .35
def averse(d, g=.12): return _bande(rng.standard_normal(int(d * SR)), 1200, 7000) * np.minimum(1, T(d)[:int(d * SR)] / .4) * np.minimum(1, (d - T(d)[:int(d * SR)]) / .2) * g
def coucou(): return np.concatenate([bop(780, .16, .82, .5), np.zeros(int(.06 * SR)), bop(620, .22, .85, .5)])  # signal piéton des carrefours japonais
def pneus(d=.45, g=.35): t = T(d); return _bande(np.sin(2 * np.pi * np.cumsum(950 + 120 * np.sin(2 * np.pi * 9 * t)) / SR) + .5 * rng.standard_normal(len(t)), 700, 2600) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .12) * g
def plouf(g=1.0): d = .9; t = T(d); return (_bande(rng.standard_normal(len(t)), 300, 4500) * np.exp(-t * 5.5) * np.minimum(1, t / .015) * 1.1 + np.sin(2 * np.pi * np.cumsum(60 + 90 * np.exp(-t * 18)) / SR) * np.exp(-t * 8) * .8) * g
def sifflet_police(g=.3): t = T(.55); return np.sin(2 * np.pi * np.cumsum(2350 + 160 * np.sign(np.sin(2 * np.pi * 26 * t))) / SR) * np.minimum(1, t / .02) * np.minimum(1, (.55 - t) / .06) * g
# ambiances
s.bruit(0, murmure(e["mot"], .1)); A("mot", "dit", oiseaux, .1); A("dit", "an73", murmure, .11); A("an73", "n2", ronron, 100, .03); A("n2", "cert", murmure, .07); A("cert", "sal", oiseaux, .1); A("n3", "fait", murmure, .1); s.bruit(e["fait"] + .3, averse(e["toi"] - e["fait"] - .3, .11)); A("toi", "abo", oiseaux, .11); s.bruit(e["abo"], murmure(duree - e["abo"], .13))
# bruitages
s.bruit(.05, coucou()); s.bruit(e["vert"] - .04, tic(.6)); s.bruit(e["bleu"] - .02, cloche(1568, 1.0, .32)); s.bruit(e["bleu"], etincelles(.8, .22)); s.bruit(e["bleu"] + .04, choc(.6, .3))
for q, v in (("q1", "v1"), ("q2", "v2"), ("q3", "fx")):
    s.bruit(e[q], pop(760, .55)); s.bruit(e[q] + .3, pop(1010, .55)); t0 = e[q] + .55; pas3 = max(.2, (e[v] - .1 - t0) / 3)
    for k in range(3): s.bruit(t0 + k * pas3, tic(.7)); s.bruit(t0 + (k + .5) * pas3, tic(.3))
s.bruit(e["v1"], tampon()); s.bruit(e["v1"] + .05, cloche(1318, .7, .26)); s.bruit(e["pres"], wah(((392, .12), (330, .28)), .2)); s.bruit(e["bv"], goutte(.5)); s.bruit(e["bv"] + .32, croc(.4))
for k in range(5): s.bruit(e["dit"] + .1 + k * .3, pas(.3))
s.bruit(e["fb"], pop(1150, .6)); s.bruit(e["fb"] + .1, foule(.8, .3)); s.bruit(e["an73"], tic(.5))
for k in range(4): s.bruit(e["an73"] + .55 + k * max(.12, (e["plus"] + .3 - e["an73"] - .5) / 5), tic(.6))
s.bruit(e["plus"] + .3, cloche(1760, .9, .28))
s.bruit(e["n2"] - .05, souffle(.3, 600, 2600, .35))
for k in range(5): s.bruit(e["n2"] + .1 + k * .24, pas(.4))
s.bruit(e["n2"] + .5, klaxon(.14, .22)); s.bruit(e["n2"] + .72, klaxon(.2, .22)); s.bruit(e["gar"] - .1, pop(600, .55)); s.bruit(e["sans"] + .2, wah(((311, .14), (247, .3)), .2)); s.bruit(e["v2"], tampon()); s.bruit(e["v2"] + .05, cloche(1318, .7, .26))
s.bruit(e["cert"] + 1.33, tampon()); s.bruit(e["pol"] + .3, roulis(.8, .35)); s.bruit(e["pol"] + 1.2, tic(.7)); s.bruit(e["pas"] - .1, choc(.8, .35)); s.bruit(e["pas"] - .05, sifflet_police(.16)); s.bruit(e["pil"] + .1, moteur(1.3, 58, .14)); s.bruit(e["chat"] + .32, wah(((880, .12), (1100, .2), (780, .25)), .14))
s.bruit(e["n3"] - .05, souffle(.3, 600, 2600, .35)); s.bruit(e["joli"] - .2, etincelles(.8, .24)); s.bruit(e["fx"], tampon()); s.bruit(e["fx"] + .05, wah(((262, .16), (208, .32)), .24)); s.bruit(e["fx"] + .3, moteur(1.8, 70, .16)); s.bruit(e["att"], pneus()); s.bruit(e["att"] + .7, klaxon(.3, .2))
for k in range(8): s.bruit(e["un"] + .12 + k * .18, bop(500 + 60 * k, .06, 1.3, .32))
s.bruit(e["front"] + .52, claque() * .6); s.bruit(e["coupe"] + .2, moteur(1.4, 88, .2)); s.bruit(e["am"] - .35, pneus(.5, .4)); s.bruit(e["am"] - .02, sifflet_police(.2)); s.bruit(e["am"] + .1, tampon())
s.coupe_musique(e["fait"] - .3, e["pluie"] - .05); s.bruit(e["fait"] + .85, choc(1.0, .9)); s.bruit(e["fait"] + .9, gong(.35)); s.bruit(e["pluie"], moteur(e["ecl"] - e["pluie"] - .2, 66, .1)); s.bruit(e["fla"], goutte(.55)); s.bruit(e["fla"] + .35, goutte(.45)); s.bruit(e["pie"] + .1, sifflet(((1568, .14), (1760, .14), (1976, .2)), .1))
s.bruit(e["ecl"] - .3, moteur(.6, 95, .2)); s.bruit(e["ecl"] - .12, plouf(.85)); s.bruit(e["ecl"] + .6, goutte(.4)); s.bruit(e["six"] - .02, caisse(.45)); s.bruit(e["six"] + .02, tampon())
for k in range(5): s.bruit(e["six"] + .3 + k * .28, cloche(2100 + 120 * k, .15, .15))
s.bruit(e["boue"], goutte(.4)); s.coupe_musique(e["qui"], e["lep"]); s.bruit(e["lep"] - .02, choc(1.0, .45)); s.bruit(e["lep"] + .3, sifflet_police(.18)); s.bruit(e["lep"] + .1, wah(((330, .14), (294, .14), (262, .35)), .2))
for k in range(5): s.bruit(e["toi"] + .1 + k * .32, souffle(.18, 1500, 4200, .25))
for k in range(3): s.bruit(e["toi"] + .35 + .22 * k, pop(900 + 180 * k, .5))
s.bruit(e["com"], pop(1300, .4)); s.bruit(e["abo"], coucou()); s.bruit(e["abo"] + .05, etincelles(.9, .22)); s.bruit(e["abo"] + .1, foule(1.2, .4)); s.bruit(e["abo"] + .7, klaxon(.14, .18))
s.mixe(mus_db=-13)
