# Son de « omiyage » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "omiyage"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Avec des photos") + 0.1, tic(.5))
for k in range(5): s.bruit(say("Beaucoup") + 0.25 * k, pop(900 + 120 * k, .45))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, après") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("mains vides") + 0.2, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Au Japon, après") + 0.3, etincelles(.6, .2))
for k, m in enumerate(("Des douceurs", "Emballées", "On en vend")): s.bruit(say(m) - 0.08, pop(900 + 200 * k, .5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Puis une pour") - 0.05, tic(.5)); s.bruit(say("le patron du") + 0.3, tic(.5))
s.bruit(say("Ta valise") + 0.2, choc(.8, .4))
s.bruit(say("Porte tes") + 0.25, pousse(.7))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
for m in ("Le gardien", "Le chauffeur", "Un pigeon"): s.bruit(say(m) - 0.05, pop(1100, .5))
s.bruit(say("avec un merci") + 0.1, etincelles(.5, .18))
s.coupe_musique(say("Mais au Japon, un") - 0.05, say("Troisièmement") - 0.1)
s.bruit(say("Mais au Japon, un") + 0.7, gong(.35))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Tu reviens") + 0.1, pousse(.6))
s.bruit(say("Bientôt") + 0.2, foule(.9, .35))
s.bruit(say("Les trains") + 0.2, choc(.7, .35))
s.coupe_musique(say("Et plus personne") - 0.05, say("Toi, tu") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
