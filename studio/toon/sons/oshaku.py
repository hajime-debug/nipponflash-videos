# Son de « oshaku » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "oshaku"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Et ils se") + 0.3, souffle(.8, 300, 1400, .3))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, on") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Regarde") + 0.3, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("On remplit le") + 0.2, souffle(.7, 300, 1400, .3))
s.bruit(say("Et ce sont") + 0.4, souffle(.7, 300, 1400, .3))
s.bruit(say("deux mains") - 0.05, etincelles(.5, .18))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Même s'il") + 0.1, souffle(.9, 300, 1400, .35))
s.bruit(say("Surtout s'il") + 0.2, choc(.5, .3))
s.bruit(say("Il comprendra") + 0.9, tic(.5))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Le serveur passe") + 0.1, pousse(.6))
s.bruit(say("Le cuisinier") + 0.1, pousse(.6))
s.bruit(say("deux mains", 2) - 0.05, etincelles(.5, .18))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("toute la ville") + 0.2, foule(.9, .35))
s.bruit(say("Bientôt") + 0.1, gong(.35))
s.coupe_musique(say("Personne ne boit") - 0.05, say("Toi, tu") - 0.1)
s.bruit(say("kanpaï") + 0.1, foule(1.0, .45)); s.bruit(say("kanpaï") + 0.15, etincelles(.8, .22))
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
