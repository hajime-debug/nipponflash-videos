# Son de « petitdej » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "petitdej"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("vrai choc") + 0.3, choc(.6, .3))
# 1. œuf cru
s.bruit(say("Numéro un") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("œuf cru") - 0.05, pop(700, .5))
s.coupe_musique(say("Pas cuit") - 0.05, say("On mélange") - 0.1)
s.bruit(say("Pas cuit") + 0.05, choc(.7, .35))
s.bruit(say("sauce soja") - 0.05, bop(500, .12, 1.6, .3))
s.bruit(say("dangereux") + 0.4, wah(((311, .2), (294, .2), (262, .6)), .3))
s.coupe_musique(say("En fait") - 0.1, say("Leur date") + 0.3)
s.bruit(say("Leur date") - 0.05, tampon())
s.bruit(say("crus") + 0.3, etincelles(.5, .18))
# 2. poisson
s.bruit(say("Numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("matin") + 0.1, cloche(1318, .25, .3)); s.bruit(say("matin") + 0.4, cloche(1568, .25, .3))
s.bruit(say("croissant") + 0.3, wah(((392, .15), (330, .15), (262, .5)), .3))
# 3. natto
s.bruit(say("Numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("boss") - 0.05, gong(.35))
s.bruit(say("gluants") + 0.2, scie(.45, .3))
s.coupe_musique(say("Ça sent") - 0.05, say("Le monsieur") - 0.1)
s.bruit(say("partout") + 0.2, pousse(.6))
s.bruit(say("fois") + 0.25, choc(.8, .4))
s.bruit(say("abandonné") + 0.2, pop(400, .5))
# fin
s.bruit(say("Bilan") - 0.05, tampon())
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
