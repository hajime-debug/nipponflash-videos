# Son de « fauxramen » : voix + musique « island » + bruitages synthétisés calés sur les mots (toon/scripts/sons.py).
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from ambiances import *
N = "fauxramen"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 0.55
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say
def toc(g=.5, f=900):  # coup sur du plastique creux
    t = T(.09); return (np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 1.52 * t)) * np.exp(-t * 60) * g
def tocs(n=2, g=.5, f=900): return np.concatenate([np.concatenate([toc(g, f), np.zeros(int(.07 * SR))]) for _ in range(n)])
def mouche(d=.9, g=.12):
    t = T(d); f = 190 + 40 * np.sin(2 * np.pi * 2.1 * t) + 14 * np.sin(2 * np.pi * 9 * t); y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR); b, a = signal.butter(2, [300 / (SR / 2), 2400 / (SR / 2)], 'band'); return signal.lfilter(b, a, y) * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .1) * g
def pinceau(d=.7, g=.3): return np.concatenate([souffle(d / 3, 1800, 5200, g) for _ in range(3)])
def plouf(g=.6): x = np.zeros(int(.7 * SR)); a = choc(g, .4); x[:len(a)] += a; b = souffle(.55, 500, 2600, g * .9); x[:len(b)] += b; return x
def eternue(g=.7):
    a = souffle(.09, 900, 3000, g * .5); n = int(.42 * SR); t = np.arange(n) / SR; b, c = signal.butter(2, [900 / (SR / 2), 6500 / (SR / 2)], 'band'); y = signal.lfilter(b, c, rng.standard_normal(n)) * np.exp(-t * 11) * g; y += np.sin(2 * np.pi * np.cumsum(420 - 380 * t) / SR) * np.exp(-t * 9) * g * .5; return np.concatenate([a, y])
def interrupteur(g=.5): return np.concatenate([tic(g), np.zeros(int(.03 * SR)), toc(g, 380)])
def miaou(d=.42, g=.22):
    t = T(d); f = 560 * (1 + .42 * np.sin(np.pi * t / d)); y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR); b, a = signal.butter(2, [600 / (SR / 2), 2600 / (SR / 2)], 'band'); return signal.lfilter(b, a, y) * np.sin(np.pi * t / d) ** .7 * g
def coq(g=.2):
    o = []
    for f, d in ((620, .1), (820, .1), (930, .34)):
        t = T(d); y = signal.sawtooth(2 * np.pi * np.cumsum(f * (1 - .12 * (t / d) ** 2) * (1 + .02 * np.sin(2 * np.pi * 26 * t))) / SR); b, a = signal.butter(2, [700 / (SR / 2), 3200 / (SR / 2)], 'band'); o.append(signal.lfilter(b, a, y) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03) * g)
    return np.concatenate(o)
# accroche : morsure dans le plastique
s.bruit(0.04, tocs(3, .4, 760)); s.bruit(0.9, grince(.5, .16)); s.bruit(say("plastique") + .1, croc(.6)); s.bruit(say("plastique") + .14, choc(.55, .35)); s.bruit(say("plastique") + .1, claque() * .4)
s.bruit(say("la plupart"), souffle(.3, 700, 3000, .4)); 
for k in range(4): s.bruit(say("la plupart") + .15 + k * .2, toc(.28, 1100 + 160 * k))
s.bruit(say("s'excusent") + .05, souffle(.3, 400, 1400, .3)); s.bruit(say("s'excusent") + .55, souffle(.3, 400, 1400, .25))
s.coupe_musique(say("Mais c'est une") - .1, say("Tu viens") - .1); s.bruit(say("Mais c'est une") - .1, bande(.7) * .5); s.bruit(say("une erreur") + .5, gong(.6))
s.bruit(say("Tu viens") - .05, etincelles(1.2, .24)); s.bruit(say("d'art"), sifflet(((784, .1), (988, .1), (1175, .24)), .16))
s.bruit(say("Au Japon, beaucoup") - .05, souffle(.6, 500, 2200, .26)); s.bruit(say("exposent") - .04, toc(.45, 520)); s.bruit(say("exposent") + .9, grince(.35, .12))
s.bruit(say("Ils sont"), cloche(1320, .8, .2)); s.bruit(say("peints") + .05, pinceau(.9, .34))
s.bruit(say("Et un faux") + .32, pop(900, .45)); s.bruit(say("dix fois"), cles(.34)); s.bruit(say("dix fois") + .08, cloche(1760, 1.0, .34)); s.bruit(say("dix fois") + .1, choc(.4, .3))
# 1932 : drame, puis la vraie raison
s.bruit(say("Un pionnier") - .06, gong(.35)); s.coupe_musique(say("trompe") - .05, say("Donc, il y a") - .1); s.bruit(say("sa femme") + .42, wah(((311, .2), (294, .2), (262, .5)), .24)); s.bruit(say("en cire") + .5, tocs(2, .6, 640))
for k in range(3): s.bruit(say("Donc, il y a") + .3 + k * .2, tampon() * .55); s.bruit(say("Donc, il y a") + .42 + k * .2, pop(900 + 220 * k, .42))
# étape 1
s.bruit(say("Premierement") - .06, souffle(.28, 600, 2600, .32)); s.bruit(say("Mache") + .02, croc(.6)); s.bruit(say("Mache") + .3, croc(.55)); s.bruit(say("Souris") + .2, etincelles(.5, .24)); s.bruit(say("Dis que") + .1, pop(1000, .4)); s.bruit(say("delicieux") + .3, etincelles(.6, .16))
s.bruit(say("Ta dent") + .15, bop(500, .4, 1.9, .35)); s.bruit(say("l'uf") + .22, bop(260, .14, 3.0, .6)); s.bruit(say("l'uf") + .22, toc(.5, 1300))
s.bruit(say("Commande"), pas(.4)); s.bruit(say("Commande") + .28, pas(.4)); s.bruit(say("un dessert") + .4, tocs(3, .5, 820))
# étape 2
s.bruit(say("Deuxiemement") - .06, souffle(.28, 600, 2600, .32))
for k in range(5): s.bruit(say("Deuxiemement") + .3 + k * .38, pas(.22))
s.bruit(say("Car il"), mouche(1.6, .12)); s.bruit(say("un trou") - .08, claque() * .4)
s.bruit(say("Allonge-toi"), bop(900, .4, .4, .3)); s.bruit(say("Allonge-toi") + .42, plouf(.7)); s.bruit(say("Pose un") + .3, bop(700, .5, .5, .25)); s.bruit(say("ventre") + .02, plouf(.4)); s.bruit(say("ventre") + .02, bop(320, .16, 2.2, .45))
s.bruit(say("Et ne"), mouche(1.7, .16)); s.bruit(say("des yeux") + .1, toc(.3, 1500)); s.bruit(say("Le patron"), pas(.4)); s.bruit(say("Le patron") + .3, pas(.4)); s.bruit(say("neuf cents") - .02, tampon() * .8)
s.bruit(say("C'est vexant") + .7, wah(((294, .16), (262, .34)), .18)); s.bruit(say("Le curry coute"), souffle(.3, 500, 2600, .3)); s.bruit(say("Le curry coute") + .15, etincelles(1.0, .24)); s.bruit(say("Le curry coute") + .22, cles(.25))
# étape 3 : la nuit
s.bruit(say("Troisiemement") - .06, souffle(.28, 600, 2600, .32)); s.bruit(say("la nuit") + .2, cloche(520, 1.4, .2)); s.coupe_musique(say("La lumiere") - .1, say("Le curry est") - .1); s.bruit(say("La lumiere") + .1, interrupteur(.7))
for k in range(4): s.bruit(say("La lumiere") + .78 + k * .16, tic(.35))
s.bruit(say("Et la") + .15, souffle(.55, 500, 1500, .22)); s.bruit(say("eternue") + .14, eternue(.85)); s.bruit(say("Lui aussi") - .02, pop(700, .4)); s.bruit(say("Lui aussi") + .4, croc(.4))
s.bruit(say("coince"), grince(.5, .14)); s.bruit(say("depuis") - .04, souffle(.9, 300, 1800, .28))
for k in range(4): s.bruit(say("depuis") + k * .3, cloche(700 + 120 * k, .5, .16))
s.coupe_musique(say("Et l'omelette") - .1, say("A minuit") - .1); s.bruit(say("Et l'omelette") + .35, pop(620, .4)); s.bruit(say("C'est la femme") - .04, gong(.7)); s.bruit(say("du pionnier") + .45, wah(((311, .18), (294, .18), (277, .4)), .2))
s.bruit(say("A minuit"), miaou()); s.bruit(say("tout le menu") - .06, sirene(.4, .12))
for k in range(5): s.bruit(say("tout le menu") + k * .33, grosse(.2) * .9); s.bruit(say("tout le menu") + .16 + k * .33, balai(.09, 3500, 9000, .3))
s.coupe_musique(say("Au lever") - .02, say("Et toi") - .1); s.bruit(say("Au lever") + .05, coq(.22)); s.bruit(say("Au lever") + .82, tampon() * .7); s.bruit(say("plus personne") + .35, tic(.3)); s.bruit(say("ne bouge") + .1, tic(.3)); s.bruit(say("ne bouge") + .45, goutte(.35))
for k in range(4): s.bruit(say("Et toi") + .12 + k * .16, pop(800 + 150 * k, .4))
s.bruit(say("Dis-le"), pop(1200, .4)); s.bruit(say("Abonne-toi") - .02, sifflet(g=.18)); s.bruit(say("Abonne-toi") + .1, etincelles(.9, .22)); s.bruit(say("Abonne-toi") + .5, flash() * .6)
for k in range(3): s.bruit(say("Attention") + k * .3, choc(.4, .3))
s.coupe_musique(say("Il a tres") - .1, duree - .02); s.bruit(say("Il a tres"), souffle(.8, 200, 700, .4)); s.bruit(say("faim") + .3, goutte(.4)); s.bruit(say("quoi faire") - .1, toc(.4, 760)); s.bruit(say("quoi faire") + .25, tocs(2, .35, 760))
# ambiances discrètes par lieu
s.bruit(0, murmure(say("Mais c'est une"), .3)); s.bruit(say("Premierement"), murmure(say("Deuxiemement") - say("Premierement"), .34)); s.bruit(say("Ils sont"), oiseaux(say("Et un faux") - say("Ils sont"), .1)); s.bruit(say("Un pionnier"), feu(say("Donc, il y a") - say("Un pionnier"), .12))
s.bruit(say("La lumiere") + .2, vent(say("Le curry est") - say("La lumiere"), .16)); s.bruit(say("Au lever"), oiseaux(2.4, .16)); s.bruit(say("Il a tres") + .1, gargouille(.6)); s.bruit(say("dix fois") + .4, caisse(.25)); s.bruit(say("s'excusent"), tissu(.4))
s.mixe(mus_db=-12)
