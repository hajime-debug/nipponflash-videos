# Son de « reverence » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "reverence"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("la plupart") + 0.3, souffle(.3, 600, 2600, .35))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, plus") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Regarde") + 0.3, wah(((311, .2), (294, .2), (262, .6)), .3))
for k, m in enumerate(("degrés pour dire", "pour un client", "pour s'excuser")): s.bruit(say(m) - 0.08, pop(900 + 200 * k, .5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Dix degrés") - 0.05, tic(.5)); s.bruit(say("Puis dix encore") - 0.05, tic(.5))
s.bruit(say("réponds juste") + 0.9, etincelles(.5, .18))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Creuse") + 0.05, choc(.8, .4)); s.bruit(say("Creuse") + 0.1, scie(.6, .3))
s.bruit(say("Ressors") + 0.2, pousse(.7))
s.bruit(say("deux mains") - 0.05, etincelles(.5, .18))
s.bruit(say("Les passants") + 0.1, foule(.9, .35))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("toute l'entreprise") + 0.3, gong(.35))
s.coupe_musique(say("Et personne") - 0.05, say("Toi, tu") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
