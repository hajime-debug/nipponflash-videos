# Son de « omikuji » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "omikuji"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("la plupart") + 0.3, souffle(.6, 300, 1400, .3))
s.bruit(say("Et ils le") + 0.9, choc(.4, .25))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, ce") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Ta malchance") + 0.1, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("On l'attache") + 0.3, souffle(.7, 300, 1400, .3))
s.bruit(say("Comme ça") + 0.2, etincelles(.5, .18))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Double") + 0.1, tic(.5)); s.bruit(say("Triple") + 0.1, tic(.5)); s.bruit(say("Triple") + 0.3, choc(.4, .25))
s.bruit(say("La malchance tire") + 0.3, pousse(.6))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Ton réveil") + 0.1, pop(900, .4)); s.bruit(say("parapluie") + 0.1, pop(1000, .4))
s.bruit(say("La lettre") + 0.1, pop(1100, .4)); s.bruit(say("bulletin") + 0.1, pop(1200, .4))
s.bruit(say("La corde du") + 0.6, wah(((294, .25), (262, .25), (220, .7)), .3))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Les passants") + 0.4, foule(.9, .3))
s.bruit(say("Le bus passe") + 0.1, souffle(1.4, 200, 900, .35))
s.bruit(say("Bientôt") + 0.1, gong(.35))
s.bruit(say("cadeau") + 0.1, etincelles(.8, .22))
s.coupe_musique(say("Seulement") - 0.05, say("Toi, tu") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
