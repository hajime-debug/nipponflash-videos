# Son de « oshiya » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "oshiya"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
for k in range(4): s.bruit(say("Pendant des") + 0.2 + 0.25 * k, tic(.5))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Aux heures") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("bondé aussi") + 0.2, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Aux heures") + 0.3, etincelles(.6, .2))
s.bruit(say("On les appelle") + 0.3, pop(1000, .5))
s.bruit(say("En gants") + 0.5, pousse(.7))
s.bruit(say("Pour que les") + 0.7, choc(.6, .35))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Respire") + 0.1, souffle(.5, 300, 1200, .3))
s.bruit(say("Les pousseurs") + 0.1, pousse(.8))
s.bruit(say("tu deviens") + 0.05, choc(.8, .4))
s.bruit(say("Ton sac") + 1.0, choc(.6, .3))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Mets des") + 0.3, etincelles(.4, .15))
s.bruit(say("Pousse ton") + 0.25, pousse(.6))
for k in range(4): s.bruit(say("Ton voisin") + 0.35 + 0.3 * k, pop(800 + 150 * k, .45))
s.coupe_musique(say("Mais le quai") - 0.05, say("Troisièmement") - 0.1)
s.bruit(say("Mais le quai") + 0.8, gong(.35))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
for m in ("Pousse le quai", "Puis la gare", "Puis tout le"): s.bruit(say(m) + 0.05, choc(.7, .35))
s.bruit(say("poussent les pousseurs") + 0.1, foule(.9, .3))
s.bruit(say("Bientôt") + 0.2, foule(.9, .35))
s.coupe_musique(say("Et les portes") - 0.05, say("Toi, tu t'arrêtes") - 0.1)
s.bruit(say("Et les portes") + 0.9, choc(.9, .45))
# fin
s.bruit(say("Toi, tu t'arrêtes") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu t'arrêtes") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu t'arrêtes") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
