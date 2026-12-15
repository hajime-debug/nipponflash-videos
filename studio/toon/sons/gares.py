# Son de « gares » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "gares"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("papier officiel") + 0.1, etincelles(.5, .2))
s.bruit(say("Voici") + 0.3, pop(1000, .5)); s.bruit(say("Voici") + 0.45, pop(1200, .5)); s.bruit(say("Voici") + 0.6, pop(1400, .5))
# 1. retard
s.bruit(say("Numéro un") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("dix minutes") - 0.05, tic(.5)); s.bruit(say("dix minutes") + 0.25, tic(.5))
s.bruit(say("À la sortie") - 0.1, cloche(1318, .25, .3))
s.bruit(say("Gratuit") + 0.05, pop(1200, .5))
s.coupe_musique(say("Je le montre") - 0.05, say("punie") - 0.1)
s.bruit(say("punie") + 0.35, etincelles(.6, .2))
s.bruit(say("Chez") - 0.1, tampon())
# 2. ekiben
s.bruit(say("Numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("faim") + 0.3, bop(300, .15, 0.7, .35))
s.bruit(say("sandwich") + 0.4, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Le quai") + 0.4, etincelles(.5, .18))
for w in ("Bœuf", "crabe", "poulpe"): s.bruit(say(w) - 0.1, pop(1000, .45))
s.bruit(say("1885") + 0.1, gong(.35))
# 3. tampon
s.bruit(say("Numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Je tamponne") + 0.2, tampon()); s.bruit(say("Je tamponne") + 0.22, choc(.5, .25))
s.coupe_musique(say("En fait") - 0.1, say("Et des voyageurs") - 0.1)
s.bruit(say("Et des voyageurs") + 0.2, pas(.3)); s.bruit(say("Et des voyageurs") + 0.5, pas(.3))
s.bruit(say("centaines") + 0.3, wah(((392, .15), (330, .15), (262, .5)), .25))
# fin
s.bruit(say("Alors") - 0.05, pop(1000, .5)); s.bruit(say("Alors") + 0.15, pop(1200, .5)); s.bruit(say("Alors") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
