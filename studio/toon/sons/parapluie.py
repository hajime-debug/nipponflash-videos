# Son de « parapluie » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "parapluie"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro : la pluie
s.bruit(0.1, souffle(3.0, 2000, 7000, .12))
s.bruit(say("Tokyo") + 0.2, pop(900, .35))
s.bruit(say("konbini") + 0.05, pop(1500, .35))
s.coupe_musique(say("Mais c'est une") - 0.05, say("les objets oublies") - 0.6)
s.bruit(say("erreur") + 0.25, tampon())
# la vraie règle
s.bruit(say("les objets oublies") - 0.4, pop(900, .4))
s.bruit(say("Ton parapluie part") + 0.4, etincelles(.8, .2))
s.bruit(say("ils recoivent") + 0.4, pop(1100, .4))
s.bruit(say("Et des centaines") + 0.5, etincelles(1.0, .22))
for k in range(5): s.bruit(say("Presque tous transparents") + 0.3 + k * 0.1, pop(900 + 100 * k, .3))
s.bruit(say("Au bout") + 0.4, tampon())
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premierement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("On t'ouvre") + 0.3, choc(.4, .25)); s.bruit(say("On t'ouvre") + 0.6, etincelles(1.0, .22))
s.bruit(say("Tu dis") + 0.3, pop(1300, .4))
s.bruit(say("Le policier soupire") + 0.6, souffle(.8, 200, 800, .25))
# étape 2
s.bruit(say("Deuxiemement") - 0.1, souffle(.3, 600, 2600, .35))
for k in range(8): s.bruit(say("Tu en ouvres") + k * 0.45, pop(700 + 60 * k, .3))
s.bruit(say("Le matin") + 0.2, gong(.25))
s.coupe_musique(say("Il commence") - 0.05, say("Troisiemement") - 0.1)
s.bruit(say("Il commence") + 0.2, souffle(2.5, 2000, 7000, .2))
# étape 3
s.bruit(say("Troisiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Tout Tokyo") + 0.3, pop(1000, .4))
s.bruit(say("Puis tout le Japon") + 0.3, choc(.4, .25))
s.bruit(say("Les policiers") + 0.3, pop(800, .35)); s.bruit(say("Les policiers") + 0.8, pop(800, .35))
s.bruit(say("Chacun repart") + 0.3, etincelles(1.0, .22))
s.bruit(say("Le ciel") + 0.3, gong(.35))
s.bruit(say("mains vides") + 0.2, souffle(2.0, 2000, 7000, .15))
# fin
s.bruit(say("deja perdu") - 0.3, pop(1000, .5)); s.bruit(say("deja perdu") - 0.1, pop(1200, .5)); s.bruit(say("deja perdu") + 0.1, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
