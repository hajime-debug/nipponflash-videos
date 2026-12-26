# Son de « cerf » : voix + musique « island » + bruitages synthétisés calés sur les mots (toon/scripts/sons.py).
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "cerf"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 0.55
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say
def galop(d, g=.4):  # sabots : trois coups rapides, une pause
    y = np.zeros(int((d + .1) * SR)); t = 0
    while t < d:
        for k in (0, .075, .15):
            p = int((t + k) * SR); x = pas(g); y[p:p + len(x)] += x[:len(y) - p]
        t += .31
    return y
def bele(f=520, d=.32, g=.3):  # petit cri de cerf
    t = T(d); fr = f * (1 + .35 * np.sin(np.pi * t / d)) * (1 + .04 * np.sin(2 * np.pi * 28 * t)); y = signal.sawtooth(2 * np.pi * np.cumsum(fr) / SR)
    b, a = signal.butter(2, [600 / (SR / 2), 2600 / (SR / 2)], 'band'); return signal.lfilter(b, a, y) * np.sin(np.pi * t / d) ** .6 * g
def mache(n=3, g=.45): return np.concatenate([np.concatenate([croc(g), np.zeros(int(.02 * SR))]) for _ in range(n)])
def dring(g=.22): return np.concatenate([cloche(1500 + 260 * (k % 2), .07, g) for k in range(9)])
# accroche
s.bruit(0.05, souffle(.25, 500, 3000, .4)); s.bruit(0.16, pop(900, .45)); s.bruit(say("rackette") + .16, choc(.55, .35)); s.bruit(say("Japon") + .3, mache(1, .3))
s.bruit(say("la plupart"), galop(2.3, .5)); s.bruit(say("la plupart") + .1, souffle(.9, 700, 3000, .2))
s.coupe_musique(say("Mais c'est une") - .1, say("Il court plus") - .05); s.bruit(say("Mais c'est une") - .1, bande(.7) * .5); s.bruit(say("erreur") + .42, gong(.6))
s.bruit(say("Il court plus"), galop(1.6, .5)); s.bruit(say("que toi") - .2, souffle(.4, 500, 3400, .4))
s.bruit(say("A Nara"), etincelles(1.0, .2))
for k in range(5): s.bruit(say("A Nara") + .1 + k * .16, pop(700 + 90 * k, .22))
s.bruit(say("Nara") + 1.6, bele(480, .3, .2))
s.bruit(say("Selon la"), gong(.45)); s.bruit(say("un dieu"), etincelles(1.8, .26)); s.bruit(say("sur un cerf"), cloche(990, 1.2, .3))
s.bruit(say("Depuis"), sifflet(((784, .1), (988, .1), (1175, .22)), .2)); s.bruit(say("Et ils le") + .12, souffle(.28, 600, 2400, .3)); s.bruit(say("Et ils le") + .42, cloche(2100, .6, .35))
s.bruit(say("pour reclamer"), pop(900, .45)); s.bruit(say("pour reclamer") + .5, bele(560, .28, .22))
for k in range(3): s.bruit(say("Donc, il y a") + .15 + k * .22, pop(900 + 220 * k, .5))
# étape 1
s.bruit(say("aussi") + .2, tampon()); s.bruit(say("aussi") + .28, cloche(1250, .8, .3))
s.bruit(say("Donne vite"), mache(2, .3)); s.bruit(say("Tous"), mache(3, .55))
s.bruit(say("mains vides") - .15, pop(1100, .45)); s.bruit(say("C'est le vrai") + .1, cloche(1320, .9, .28))
for k in range(5): s.bruit(say("C'est le vrai") + .5 + k * .24, pas(.35))
s.coupe_musique(say("Sauf qu'il") - .15, say("Deuxiemement") - .1); s.bruit(say("ton sac") + .02, bop(300, .3, 2.6, .45)); s.bruit(say("ton sac") + .3, bele(500, .25, .25))
# étape 2
s.bruit(say("Deuxiemement") - .08, souffle(.3, 600, 2600, .35)); s.bruit(say("Il mange ton") + .15, mache(4, .45))
s.bruit(say("billet") + .15, sirene(.45, .2)); s.bruit(say("billet") + .2, claque() * .6); s.bruit(say("un contrat") - .1, souffle(.2, 1500, 5000, .35)); s.bruit(say("Il mange le") + .1, mache(5, .5))
s.bruit(say("Appelle") - .08, dring(.24)); s.coupe_musique(say("L'avocat") - .1, say("Troisiemement") - .1); s.bruit(say("L'avocat") + .1, grince(.6, .18)); s.bruit(say("est un cerf"), choc(.7, .4)); s.bruit(say("est un cerf") + .78, pop(800, .45)); s.bruit(say("est un cerf") + 1.1, mache(2, .4))
# étape 3
s.bruit(say("Troisiemement") - .08, souffle(.3, 600, 2600, .35)); s.bruit(say("Attache") + .5, bop(420, .2, 2.4, .5)); s.bruit(say("ta tete") + .1, etincelles(.7, .22))
for k in range(5): s.bruit(say("Marche a") + k * .26, pas(.4))
s.bruit(say("Broute") + .1, mache(3, .4)); s.bruit(say("Incline-toi devant") + 1.0, flash() * .7); s.bruit(say("Il te donne") + .4, pop(1200, .45))
s.bruit(say("carton") - .06, claque() * .55); s.bruit(say("Redemandes-en"), etincelles(1.0, .24))
s.coupe_musique(say("Le soir") - .1, say("Un mois") - .1); s.bruit(say("Le soir"), cloche(660, 1.4, .25)); s.bruit(say("Le soir") + .9, souffle(1.1, 180, 520, .3))
s.bruit(say("Un mois") - .05, gong(.6)); s.bruit(say("la cheffe"), choc(.6, .4)); s.bruit(say("Tu as un"), etincelles(.9, .22))
for k in range(12): s.bruit(say("Et douze") + .02 + k * .06, pop(600 + 60 * k, .28))
s.bruit(say("Toi, tu") + .2, pop(1000, .45)); s.bruit(say("ou tu cours") - .1, pop(1300, .45)); s.bruit(say("Abonne-toi"), sifflet(g=.18)); s.bruit(say("Abonne-toi") + .1, etincelles(.8, .22))
s.coupe_musique(say("que faire") - .25, duree - .02); s.bruit(say("Car demain"), galop(1.2, .35)); s.bruit(say("que faire") - .2, bele(430, .3, .25))
s.mixe(mus_db=-12)
