# Son de « pourboire » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "pourboire"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("la plupart") + 0.5, tic(.5)); s.bruit(say("la plupart") + 0.65, tic(.5))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Regarde") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Regarde") + 0.1, souffle(.4, 600, 2600, .4))
s.bruit(say("Il croit") + 0.3, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Le service") - 0.05, pop(1000, .5))
s.bruit(say("Si tu veux") + 0.1, pop(1200, .5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Cours. Cours") + 0.05, souffle(.5, 500, 2400, .4))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Glisse-la") + 0.6, etincelles(.4, .15))
s.bruit(say("Avec une deuxième") + 0.1, pop(1100, .5))
s.bruit(say("Maintenant, c'est") + 0.1, wah(((311, .2), (294, .2), (262, .6)), .3))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Puis toute la") + 0.3, foule(.9, .35))
s.bruit(say("Le serveur est") + 0.1, choc(.6, .3))
s.bruit(say("Bientôt") + 0.2, gong(.35))
s.coupe_musique(say("Et personne") - 0.05, say("Toi, tu") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
