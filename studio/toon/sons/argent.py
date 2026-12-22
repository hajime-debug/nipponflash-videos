# Son de « argent » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "argent"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("semaine") + 0.3, wah(((311, .2), (294, .2), (262, .6)), .3))
# 1. ramen : le plateau
s.bruit(say("Numéro un") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("main tendue") + 0.05, pousse(.6))
s.coupe_musique(say("Il ne le") - 0.05, say("Au Japon, on pose") - 0.1)
s.bruit(say("plateau") + 0.1, pop(900, .5))
s.bruit(say("pose") + 0.2, tampon())
for k in range(5): s.bruit(say("pièce par") + k * 0.33, cloche(1568 if k % 2 else 1318, .15, .25))
# 2. mariage : billets froissés
s.bruit(say("Numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("enveloppe") + 0.1, etincelles(.5, .18))
s.bruit(say("froissés") + 0.05, scie(.35, .3))
s.coupe_musique(say("tremble") - 0.1, say("Pour un mariage") - 0.1)
s.bruit(say("tremble") + 0.35, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("neufs") + 0.1, etincelles(.6, .2))
# 3. le montant
s.bruit(say("Numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("rond") + 0.25, pop(1200, .4))
s.coupe_musique(say("Toute la table") - 0.05, say("montant impair") - 0.1)
s.bruit(say("table") + 0.4, gong(.35))
s.bruit(say("sépare") + 0.3, choc(.7, .35))
s.bruit(say("trente") + 0.4, tampon())
# bascule : funérailles
s.bruit(say("Non") + 0.25, choc(.6, .3))
s.coupe_musique(say("En fait") - 0.1, say("Bilan") - 0.1)
s.bruit(say("décès") + 0.4, gong(.3))
s.bruit(say("plies") + 0.3, souffle(.25, 800, 2200, .3))
# fin
s.bruit(say("Bilan") - 0.05, tampon())
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
