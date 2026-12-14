# Son de « fileattente » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "fileattente"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Ils cherchent") + 0.2, souffle(.3, 600, 2600, .35))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, une") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Même le chef") + 0.5, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Ça s'appelle") - 0.05, pop(1000, .5))
s.bruit(say("Certains attendent") - 0.05, tic(.5)); s.bruit(say("Certains attendent") + 0.25, tic(.5))
s.bruit(say("Même sur le") - 0.05, pop(1200, .5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
for k in range(5): s.bruit(say("Derrière toi") + 0.2 + k * 0.22, pop(900 + 80 * k, .35))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Les gens te") + 0.1, foule(.9, .35))
s.bruit(say("La file fait") + 0.2, etincelles(.5, .18))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Elle descend") - 0.05, pop(1100, .5))
s.bruit(say("jusqu'à la mer") + 0.1, souffle(.6, 300, 1500, .4))
s.bruit(say("Bientôt") + 0.2, gong(.35))
s.coupe_musique(say("Et plus personne") - 0.05, say("Toi, tu") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
